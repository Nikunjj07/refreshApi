import { Router } from "express";
import { PrismaClient } from "../generated/prisma/client";
const mainRouter = Router();


mainRouter.post("/register",(req,res)=>{
    const prismaClient = new PrismaClient({
        datasourceUrl: process.env.DATABASE_URL
    })
    const {name, username, password} = req.body;
    if (true){

    }
    
    return res.json({
        message:"user registered!"
    })
})

mainRouter.post("/login",(req,res)=>{
    return res.json({
        message: "Login Successful!"
    })
})

mainRouter.post("/refresh",(req,res)=>{
    return res.json({
        message:"token refreshed!"
    })
})

export default mainRouter;