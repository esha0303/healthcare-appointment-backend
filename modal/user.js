import mongoose from "mongoose";

const User= new mongoose.Schema({
    name:{
        type:String}, 
    email:{
        type:String,
        unique:true},

    role:{
            type:String,
            enum:["user","admin"],
            default:"user"
        },
    password:String})
export default mongoose.model("UserDetails", User);

// schema needs to be connect with router.
//schema- what are the input field required to set.
//model-what are the crud operation need to be performed.
