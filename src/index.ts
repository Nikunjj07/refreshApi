import express from "express"
import dotenv from "dotenv"
dotenv.config()
import mainRouter from "./routes/mainRouter";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json())
app.use(cookieParser())

app.use("/api",mainRouter)

app.listen(3000,()=>{
    console.log("Server started!")
})