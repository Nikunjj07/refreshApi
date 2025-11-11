import z from "zod";

export const registerUser = z.object({
    username: z.string().min(6).max(50),
    name: z.string().min(0).max(20),
    password: z.string().min(6)
})

export const loginUser = z.object({
    username: z.string().min(6).max(50),
    password: z.string().min(6)
})