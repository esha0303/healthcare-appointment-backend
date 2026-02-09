import express from "express";
import user from "../modal/user.js";
import bcrypt from "bcrypt";

const router=express.Router();

router.post("/signup",async (req,res)=>{
    try{
        const {email, password, name}= req.body;
        const hashed= await bcrypt.hash(password, 10);
        const data= await user.create({
            name,
            email,
            password:hashed
        })
        res.status(201).json({
            success:true,
            message:"user created"
        })
       
    }
    catch(err){
        res.status(500).json({success:false});
        console.log(err.message);
    }
})

export default router;