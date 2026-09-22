import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const VerifyRegisterOtp = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email;

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!email) {
            toast.error("Email not found. Please register again.");
            navigate("/register");
        }
    }, [email, navigate]);

    const handleOtpChange = (e) => {
        const value = e.target.value.replace(/\D/g, "");

        if (value.length <= 6) {
            setOtp(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!otp) {
            toast.error("Please enter OTP");
            return;
        }

        if (otp.length !== 6) {
            toast.error("Enter a valid 6 digit OTP");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/auth/verify-otp`,
                {
                    email,
                    otp,
                },
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                toast.success("Account verified successfully!");

                navigate("/events");
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "OTP verification failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF8F6] flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md">

                {/* Brand */}
                <div className="text-center mb-8">

                    <Link
                        to="/"
                        className="inline-block text-3xl font-extrabold text-[#FF5A36]"
                    >
                        Evently
                    </Link>

                    <h1 className="mt-6 text-3xl font-bold text-[#1A1A1A]">
                        Verify your email
                    </h1>

                    <p className="mt-2 text-gray-500 leading-relaxed">
                        We've sent a 6-digit verification code to
                    </p>

                    <p className="mt-1 font-semibold text-[#1A1A1A] break-all">
                        {email}
                    </p>

                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-7 sm:p-8">

                    <form onSubmit={handleSubmit}>

                        {/* OTP */}
                        <div>
                            <label
                                htmlFor="otp"
                                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                            >
                                Enter OTP
                            </label>

                            <input
                                id="otp"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                value={otp}
                                onChange={handleOtpChange}
                                placeholder="Enter 6-digit OTP"
                                maxLength={6}
                                className="w-full px-4 py-4 rounded-xl border border-gray-200 outline-none text-center text-2xl tracking-[0.5em] font-semibold transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                            />

                            <p className="text-xs text-gray-400 mt-2">
                                OTP is valid for a limited time.
                            </p>
                        </div>

                        {/* Verify button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-6 bg-[#FF5A36] hover:bg-[#E94A29] text-white font-semibold py-3.5 rounded-xl transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Verifying..." : "Verify Account"}
                        </button>

                    </form>

                    {/* Back to register */}
                    <div className="mt-6 text-center text-sm text-gray-500">
                        Didn't register with this email?{" "}
                        <Link
                            to="/register"
                            className="font-semibold text-[#FF5A36] hover:text-[#E94A29]"
                        >
                            Register again
                        </Link>
                    </div>

                </div>

                {/* Security text */}
                <p className="text-center text-xs text-gray-400 mt-6">
                    Don't share your verification code with anyone.
                </p>

            </div>
        </div>
    );
};

export default VerifyRegisterOtp;