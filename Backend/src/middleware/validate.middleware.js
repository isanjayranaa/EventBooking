const validate = require("validator");

const registerUser =async (req,res)=>{
    try {
        const {name,email,password} = req.body;
        const trimmedEmail = email.trim().lowerCase();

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
        if(!validate.isEmail(trimmedEmail)){
            return res.status(400).json({
                success:false,
                message:"Enter a valid email"
            })
        }
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}

module.exports = {
    registerUser,
}