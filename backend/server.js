import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
import dotenv from "dotenv";
import authRoutes from "./Routes/authRoutes.js"

const app=express()
dotenv.config()
app.use(cors())
app.use(express.json())

connectDB()

app.get("/",(req,res)=>{
    res.send("API working")
})
app.use("/api/auth",authRoutes)

const PORT=process.env.PORT

app.listen(PORT,()=>console.log(`Server is running on port http://localhost:${PORT}`))