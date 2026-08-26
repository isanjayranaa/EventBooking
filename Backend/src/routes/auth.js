const express = require("express");
const { registerUser, loginUser, verifyOtp } = require("../controllers/auth.controller");
const authRouter = express.Router();

authRouter.post("/register",registerUser);
authRouter.post("/login",loginUser)
authRouter.post("/verify-otp",verifyOtp)


module.exports = authRouter