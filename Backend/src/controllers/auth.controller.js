const { registerUserValidation } = require("../middleware/validate.middleware");
const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");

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
        })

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
        })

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