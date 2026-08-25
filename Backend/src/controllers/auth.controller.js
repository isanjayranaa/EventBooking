const { registerUserValidation } = require("../middleware/validate.middleware");
const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const { sendOtpEmail } = require("../utils/nodemailer");
const otpModel = require("../models/otp.model");

const registerUser = async (req,res) =>{
    const {name,email,password} = req.body || {};
    try {
        registerUserValidation(req,res);
        const existUser  = await userModel.findOne({email})
        if(existUser) {
            return res.status(409).json({
                success:false,
                message:"User already exist"
            })
        }

        const hashpassword = await bcrypt.hash(password,10);

        const user = await userModel.create({
            name,
            email,
            password:hashpassword
        });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        console.log(otp);

        await otpModel.create({
            email:user.email,
            otp,
            action:"account_verification"
        })

        await sendOtpEmail(user.email,otp,"account_verification")

        return res.status(201).json({
            success:true,
            message:"User created successfully",
            user :{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                isVerified:user.isVerified
            }
        });

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:`Internal Error ${error}`
        })
    }
}


module.exports = {
    registerUser,
}