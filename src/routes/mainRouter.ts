import { Router } from "express";
import { PrismaClient } from "../generated/prisma/client";
import bcrypt from "bcrypt"
import { loginUser, registerUser } from "../models";
import { sign } from "jsonwebtoken"

const mainRouter = Router();

mainRouter.post("/register",async(req,res)=>{
    try{
        const prismaClient = new PrismaClient({
            datasourceUrl: process.env.DATABASE_URL
        })
        const {name, username, password} = req.body;
        const parsed = registerUser.safeParse({
            username,
            name,
            password
        })
        if (!parsed.success){
            return res.status(400).json({
                message:"Invalid Inputs"
            });
        }
        
        const existingUser = await prismaClient.user.findFirst({
            where:{
                username
            }
        })
        if (existingUser){
            return res.json({
                message:"User already exists!"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);
        const user = await prismaClient.user.create({
            data:{
                username,
                name,
                password:hashedPassword
            }
        })
        const token = sign({id:user.id},process.env.JWT_SECRET || "")
        res.cookie("token", token)
        return res.json({
            message:"user registered!"
        })
    }catch(e){
        return res.status(400).json({
            message: "Registration Failed",
            details: e
        })
    }
})

mainRouter.post("/login",async(req,res)=>{
    try{
        const prismaClient = new PrismaClient({
            datasourceUrl: process.env.DATABASE_URL
        })
        const {username, password} = req.body;
        const parsed = loginUser.safeParse({
            username,
            password
        })
        if (!parsed.success){
            return res.status(400).json({
                message:"Invalid Inputs"
            });
        }
        
        const user = await prismaClient.user.findFirst({
            where:{
                username
            }
        })
        if (!user){
            return res.json({
                message:"User doesn't exist!"
            })
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"Incorrect Password"
            })
        }
        const token = sign({id:user.id},process.env.JWT_SECRET || "")
        res.cookie("token", token)
        return res.json({
            message:"user logged in!"
        })
    }catch(e){
        return res.status(400).json({
            message: "Login Failed",
            details: e
        })
    }
})

mainRouter.post("/refresh",(req,res)=>{
    return res.json({
        message:"token refreshed!"
    })
})

export default mainRouter;