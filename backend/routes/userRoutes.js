const express=require("express");
const { register, login, forgetPassword } = require("../controllers/userControllers");
const userRouter=express.Router();

userRouter.post("/register",register);
userRouter.post("/login",login);
userRouter.post("/forget-password",forgetPassword);

module.exports=userRouter;