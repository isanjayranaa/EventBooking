const validate = require("validator");

const registerUserValidation =async (req,res)=>{
    try {
        const {name,email,password} = req.body || {};
        
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message: "All fields are required"
            })
        }
        if(name.trim().length > 15){
            return res.status(400).json({
                success:false,
                message:"Name is too big"
            })
        }
        
        const trimmedEmail = email.trim().toLowerCase();

        if(!validate.isEmail(trimmedEmail)){
            return res.status(400).json({
                success:false,
                message:"Enter a valid email"
            })
        }
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:`Internal server error ${error}`
        })
    }
}

const loginUserValidation = async (req,res) =>{
    const {email,password}=req.body || {};

    if(!email || !password){
        return res.status(400).json({
            success:false,
            message:"All fields are reqquired"
        })
    }
}

module.exports = {
    registerUserValidation,
    loginUserValidation
}