const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
require("dotenv").config();

const authMiddleware =async (req, res, next) => {
    const token = req.cookies.eventAccessToken;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided Login first"
        })
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        

        if (!decode) {
            return res.status(401).json({
                success: false,
                message: "Invalid token provided"
            })
        }
        const user = await userModel.findOne({_id:decode.id});
        console.log("Auth-",user)
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, 
            message: "Invalid or expired token" 
        });
    }
}

const adminMiddleware = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: "Only admin can access"
        })
    }
}

module.exports = { authMiddleware, adminMiddleware };