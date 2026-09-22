const express = require("express");
const { registerUser, loginUser, verifyOtp, profile, logout } = require("../controllers/auth.controller");
const { authMiddleware } = require("../middleware/auth.middleware");
const authRouter = express.Router();

authRouter.post("/register",registerUser);
authRouter.post("/login",loginUser)
authRouter.post("/verify-otp",verifyOtp)
authRouter.get("/profile",authMiddleware,profile)
authRouter.post("/logout",authMiddleware,logout);


module.exports = authRouter