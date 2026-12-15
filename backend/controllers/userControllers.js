const User = require("../models/User");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");
const crypto=require("crypto");
const { sendOtpMail } = require("../config/mail");

exports.register=async(req,res)=>{
    try{
        const {fullName,email,password,focus}=req.body;

        if(!fullName || !email || !password){
            return res.status(400).json({
                message:"All Fields are required"
            })
        }

        const userExist=await User.findOne({email});
        if(userExist){
            return res.status(400).json({
                success: false,
                message: "An account with this email already exists"
            }); 
        }

        const user=await User.create({
            fullName,
            email,
            password,
            focus
        });
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{ expiresIn: "7d" });

         return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                _id: user._id,
                fullName: user.fullName,
                email: user.email
            },
            token
        });

    }catch(error){
        console.log(error.message)
    }
}

exports.login=async(req,res)=>{
    try{
        const {email,password,rememberMe}=req.body;
        const isRemember = rememberMe === true;

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        };

        if (isRemember) {
            cookieOptions.maxAge = 30 * 24 * 60 * 60 * 1000;
        }

        const userExists=await User.findOne({email});
        if(!userExists){
            return res.status(400).json({
                message:"You should register first!"
            })
        }

        const comparePass=await bcrypt.compare(password,userExists.password);
        if(!comparePass){
            return res.status(400).json({
                message:"Invaid Credintails"
            })
        }

        const token=jwt.sign({id:userExists._id},process.env.JWT_SECRET,{ expiresIn: "7d" });
        res.cookie("token", token, cookieOptions);

         return res.status(201).json({
            success: true,
            message: "Login successfully",
            data: {
                _id: userExists._id,
                fullName: userExists.fullName,
                email: userExists.email
            },
            token
        });
    }catch(error){
        console.log(error.message);
    }
}

exports.forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userFound = await User.findOne({ email: normalizedEmail });

    if (!userFound) {
      return res.status(400).json({
        success: false,
        message: "There is no user with this email!",
      });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    userFound.resetPasswordToken = hashedOtp;
    userFound.resetPasswordExpire = Date.now() + 15 * 60 * 1000;
    await userFound.save();

    try {
      await sendOtpMail(normalizedEmail, otp);
    } catch (mailErr) {
      console.error("Mail send error:", mailErr);
      userFound.resetPasswordToken = undefined;
      userFound.resetPasswordExpire = undefined;
      await userFound.save();

      return res.status(500).json({
        success: false,
        message: "Failed to send OTP email. Please try again later.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully.",
    });
  } catch (error) {
    console.error("forgetPassword error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};