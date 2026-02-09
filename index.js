import express from "express";
import cors from "cors";
import userRouter from "./router/userRouterSign.js";
import Login from "./router/allRouterLogin.js";
import adminRouter from "./router/adminSignup.js";
import str from "./router/practice.js";
import connectDB from "./mongoose/connect.js";
import { connect } from "mongoose";
// import contact from "./controller/contactcontroller.js";
const app=express();
connectDB();
app.use(cors());
app.use(express.json());

app.use("/api", userRouter);
app.use("/adminapi",adminRouter);
app.use("/allLogin",Login);
app.get("/",(req,res)=>{
    res.json("done");
})

app.listen(8000,()=>{
    console.log("woking fine")
    console.log([] == false);

})






























































