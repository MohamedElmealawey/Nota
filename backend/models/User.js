const mongoose = require('mongoose');
const bcrypt=require("bcrypt");

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        trim:true,
    },
    tasks:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Task",
        }
    ],
    focus:{
        type:String,
        enum: ['work', 'personal', 'student','courses'],
        default: 'work'
    },
    resetPasswordToken: {
        type: String,
        default: null,
    },
        resetPasswordExpire: {
        type: Date,
        default: null,
    },
},{timestamps:true});

userSchema.pre("save",async function (){
    try{
        this.password=await bcrypt.hash(this.password,10);
    }catch(error){
        console.log(error.message)
    }
})

const User=mongoose.model("User",userSchema);
module.exports=User;