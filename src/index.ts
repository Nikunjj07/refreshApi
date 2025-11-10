import express from "express"

const app = express();
app.use(express.json())

app.use("/",(req,res)=>{
    return res.send("Health Check")
})

app.listen(3000,()=>{
    console.log("Server started!")
})