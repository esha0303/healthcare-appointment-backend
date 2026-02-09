import express from "express";
import admin from "../modal/admin.js";
import bcrypt from "bcrypt";
const router=express.Router();

router.post("/admin",async(req,res)=>{
try{
const{name,email, password}=req.body;
const hashedpassword= await bcrypt.hash(password, 10)
const details= await admin.create({
    name,email,
    password:hashedpassword
})
console.log(details);
res.status(201).json({
    success:true,
    msg:"admin created"
})
}
catch(error){
res.status(500).json("error found");
}
})

export default router;