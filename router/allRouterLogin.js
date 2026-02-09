import express from "express";
import user from "../modal/user.js";
import bcrypt from "bcrypt";
const router=express.Router();

router.post("/login",async(req,res)=>{
    try{
         const {email, password}= req.body;

if (!email || !password) {
  return res.status(400).json({ msg: "Email & password required" });
}


         const find= await user.findOne({email});

         
         if(!find){
             res.status(201).json("user not found");
         }
         const ismatch=await bcrypt.compare(password, find.password);
         if(!ismatch){
            res.status(401).json("incorrect credentials");
         }

         res.status(200).json({
            success:true,
            role:find.role,
            msg:"Login successful"
         })
    }
    catch(error){
console.log(error);
        res.status(500).json("server error");
    }
})
export default router;