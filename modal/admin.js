import express from "express";
import mongoose from "mongoose";

const adminDetails= mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        unique:true
    },
    
    role:{
        type:String,
        enum:["user","admin"],
        default:"admin"
    },
    password:{
        type:String
    }
}) 
export default mongoose.model("adminInfo", adminDetails)