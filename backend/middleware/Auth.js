const jwt =require("jsonwebtoken");

exports.isAuth=async(req,res,nxt)=>{
    const token =req.headers.authorization.split(" ")[1] || req.cookies;

    if(!token){
        return res.status(400).json({
            success:false,
            message:"Not Authorized Login again"
        })
    }

    try{
        const token_decode=jwt.verify(token,process.env.JWT_SECRET);
        req.userId=token_decode.id;
        nxt();

    }catch(error){
        console.log(error.message);
    }
}