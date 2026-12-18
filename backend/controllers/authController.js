
import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

/*signup*/
export const signup=async(req,res)=>{
    try{
        const{name,email,password}=req.body
        if(!name || !email || !password){
            return res.status(400).json({
                message:"All fields are required"
            })
        }
        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({
                message:"User Already Exists"
            })
        }

        /* Hash password*/
        const hashPassword=await bcrypt.hash(password,10)

        /*create user*/
        const user=await User.create({
            name,email,password:hashPassword
        })
        res.status(201).json({
            message:"Signup successful",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
    }
    catch(error)
    {
        res.status(500).json({
            message:error.message
        })
    }
}

/*Login*/
export const login=async(req,res)=>{
    try{
        const{email,password}=req.body
        if(!email || !password){
            return res.status(400).json({
                message:"Email and Password are required"
            })
        }
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }

        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:"1d"})

        res.status(200).json({
            message:"Login successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}