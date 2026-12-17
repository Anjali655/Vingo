import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";

const SignUp = () => {
    const primaryColor = "#ff4d2d";
    const hoverColor = "#e64323";
    const bgColor = "#fff9f6";
    const borderColor = "#ddd";
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("user");
    const navigate = useNavigate();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mobile, setMobile] = useState("");

    const handleSignup = async () => {
        console.log("SIGNUP BUTTON CLICKED");

        console.log({
            fullName,
            email,
            password,
            mobile,
            role,
        });

        try {
            const result = await axios.post(
                `${serverUrl}/api/auth/signup`,
                {
                    fullName,
                    email,
                    password,
                    mobile,
                    role,
                },
                {
                    withCredentials: true,
                },
            );

            console.log("SIGNUP SUCCESS:", result.data);

            navigate("/signin");
        } catch (error) {
            console.log("SIGNUP ERROR:", error);
            console.log("STATUS:", error.response?.status);
            console.log("DATA:", error.response?.data);
        }
    };

    return (
        <div
            className="min-h-screen w-full flex items-center justify-center p-4 "
            style={{ backgroundColor: bgColor }}
        >
            <div
                className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border`}
                style={{ border: `1px solid ${borderColor}` }}
            >
                <h1
                    className={`text-3xl font-bold mb-2 text-[${primaryColor}]`}
                    style={{ color: primaryColor }}
                >
                    Vingo
                </h1>

                <p className="text-gray-600 mb-8">
                    Create your account to get started with the delicious food
                    deliveries{" "}
                </p>

                {/* Full name*/}
                <div className="mb-4">
                    <label
                        htmlFor="fullName"
                        className="text-gray-700 block font-medium mb-1"
                    >
                        Full Name
                    </label>
                    <input
                        type="text"
                        onChange={(e) => setFullName(e.target.value)}
                        value={fullName}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                        placeholder="Enter your name"
                        style={{ border: `1px solid ${borderColor}` }}
                    />
                </div>

                {/* email */}
                <div className="mb-4">
                    <label
                        htmlFor="email"
                        className="text-gray-700 block font-medium mb-1"
                    >
                        Email
                    </label>
                    <input
                        type="email"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                        placeholder="Enter your email"
                        style={{ border: `1px solid ${borderColor}` }}
                    />
                </div>

                {/* mobile*/}
                <div className="mb-4">
                    <label
                        htmlFor="mobile"
                        className="text-gray-700 block font-medium mb-1"
                    >
                        Mobile
                    </label>
                    <input
                        type="text"
                        onChange={(e) => setMobile(e.target.value)}
                        value={mobile}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                        placeholder="Enter your mobile"
                        style={{ border: `1px solid ${borderColor}` }}
                    />
                </div>

                {/* Password*/}
                <div className="mb-4">
                    <label
                        htmlFor="password"
                        className="text-gray-700 block font-medium mb-1"
                    >
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={`${!showPassword ? "password" : "text"}`}
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                            placeholder="Enter your password"
                            style={{ border: `1px solid ${borderColor}` }}
                        />
                        <button
                            className="absolute text-gray-500 right-3 top-3 cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                        </button>
                    </div>
                </div>


                {/* Role */}
                <div className="mb-4">
                    <label
                        htmlFor="text"
                        className="text-gray-700 block font-medium mb-1"
                    >
                        Role
                    </label>
                    <div className="flex gap-2">
                        {["user", "owner", "deliveryBoy"].map((r) => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRole(r)}
                                className="flex-1 border rounded-lg px-3 py-2 text-center font-medium transition-colors cursor-pointer"
                                style={
                                    role === r
                                        ? {
                                            backgroundColor: primaryColor,
                                            color: "white",
                                        }
                                        : {
                                            border: `1px solid ${primaryColor}`,
                                            color: primaryColor,
                                        }
                                }
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sign up*/}
                <button
                    onClick={handleSignup}
                    className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
                >
                    Sign Up
                </button>

                {/* Social media*/}
                <button className="w-full mt-4 flex items-center border justify-center gap-2  rounded-lg px-4 py-2 transition duration-200 border-gray-400 hover:bg-gray-100 cursor-pointer">
                    <FcGoogle size={20} />
                    <span>Sign up with Google</span>
                </button>

                <p
                    className="text-center mt-2 cursor-pointer"
                    onClick={() => navigate("/signin")}
                >
                    Already have an account?
                    <span className="text-[#ff4d2d]"> Sign In</span>
                </p>
            </div>
        </div>
    );
};

export default SignUp;
