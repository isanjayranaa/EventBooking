const { registerUserValidation, loginUserValidation } = require("../middleware/validate.middleware");
const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const { sendOtpEmail } = require("../utils/nodemailer");
const otpModel = require("../models/otp.model");
const generateToken = require("../utils/generateToken");

const registerUser = async (req, res) => {
    const { name, email, password } = req.body || {};
    try {
        registerUserValidation(req, res);
        const existUser = await userModel.findOne({ email })
        if (existUser) {
            return res.status(409).json({
                success: false,
                message: "User already exist"
            })
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name,
            email,
            password: hashpassword
        });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        await otpModel.create({
            email: user.email,
            otp,
            action: "account_verification"
        })

        await sendOtpEmail(user.email, otp, "account_verification")

        return res.status(201).json({
            success: true,
            message: "OTP sent to your email. Please verify your account."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal Error ${error}`
        })
    }
}

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        loginUserValidation(req, res);

        const user = await userModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        if (!user.isVerified && user.role === "user") {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();

            await otpModel.deleteMany({ email, action: "account_verification" });  // old password deleted

            await otpModel.create({
                email,
                otp,
                action: "account_verification"
            })

            await sendOtpEmail(email, otp, "account_verification");

            return res.status(400).json({
                success: false,
                message: "Account not verified, check your email"
            })
        }

        const token = generateToken(user)
        res.cookie("eventAccessToken", token, {
            httpOnly: true,
            secure: process.env.ENVIRONMENT === "development" ? false : true,
            sameSite: process.env.ENVIRONMENT === "development" ? "lax" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        .status(200).json({
            success: true,
            message: "login successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }
}

const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;
    try {
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        if (otp.length > 6) {
            return res.status(400).json({
                success: false,
                message: "Enter 6 digit Otp"
            });
        }

        const user = await userModel.findOne({ email, isVerified: true });

        if (user) {
            return res.status(409).json({
                success: true,
                message: "Already verified user"
            })
        }

        const otpRecord = await otpModel.findOne({ email, otp, action: "account_verification" })

        if (!otpRecord) {
            return res.status(400).json({
                success: false,
                message: "Ivalid OTP or expired OTP"
            })
        }

        const verifiedUser = await userModel.findOneAndUpdate({ email }, { isVerified: true },{new:true});
        await otpModel.deleteMany({ email, action: "account_verification" });

        const token = generateToken(verifiedUser)


        res.cookie("eventAccessToken", token, {
            httpOnly: true,
            secure: process.env.ENVIRONMENT === "development" ? false : true,
            sameSite: process.env.ENVIRONMENT === "development" ? "lax" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })

        .status(200).json({
            success: true,
            message: "Account is verified",
            user: {
                id: verifiedUser._id,
                name: verifiedUser.name,
                email: verifiedUser.email,
                role: verifiedUser.role,
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }
}

const profile = async (req,res) => {
    try {
        const user = req.user;
        // await userModel.findOne()
        res.status(200).json({
            success:true,
            user
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Internal error"
        })
    }
}

const logout = (req, res) => {
  try {
    res.clearCookie("eventAccessToken", {
      httpOnly: true,
      secure: process.env.ENVIRONMENT === "development" ? false : true,
      sameSite: process.env.ENVIRONMENT === "development" ? "lax" : "strict",
    });

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal error while logout",
    });
  }
};


module.exports = {
    registerUser,
    loginUser,
    verifyOtp,
    profile,
    logout
}