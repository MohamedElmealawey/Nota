const { default: mongoose } = require("mongoose")

exports.connectDB=async()=>{
    try{
        await mongoose.connect(process.env.DB_URI).then(()=>{
            console.log("DB Connected")
        })
    }catch(error){
        console.log(error.message)
    }
}