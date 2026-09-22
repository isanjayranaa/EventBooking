import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { name, email, password, confirmPassword } = formData;

        if (!name || !email || !password || !confirmPassword) {
            toast.error("Please fill all fields");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/auth/register`,
                {
                    name,
                    email,
                    password,
                },
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                toast.success("OTP sent to your email");

                navigate("/verify-otp", {
                    state: {
                        email,
                    },
                });
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF8F6] flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md">

                {/* Logo / Brand */}
                <div className="text-center mb-8">
                    <Link
                        to="/"
                        className="inline-block text-3xl font-extrabold text-[#FF5A36]"
                    >
                        EventHub
                    </Link>

                    <h1 className="mt-6 text-3xl font-bold text-[#1A1A1A]">
                        Create your account
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Join us and discover amazing events
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-7 sm:p-8">

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                            >
                                Full Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                            >
                                Confirm Password
                            </label>

                            <input
                                id="confirmPassword"
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#FF5A36] hover:bg-[#E94A29] text-white font-semibold py-3.5 rounded-xl transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Creating account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Login */}
                    <div className="mt-6 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-[#FF5A36] hover:text-[#E94A29]"
                        >
                            Login
                        </Link>
                    </div>

                </div>

                {/* Bottom text */}
                <p className="text-center text-xs text-gray-400 mt-6">
                    By creating an account, you agree to our terms and privacy policy.
                </p>

            </div>
        </div>
    );
};

export default Register;