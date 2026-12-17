import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";

const SignIn = () => {
    const primaryColor = "#ff4d2d";
    const hoverColor = "#e64323";
    const bgColor = "#fff9f6";
    const borderColor = "#ddd";
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("user");
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignIn = async () => {
        console.log("SIGNIN BUTTON CLICKED");

        console.log({ email, password });

        try {
            const result = await axios.post(`${serverUrl}/api/auth/signin`, { email, password }, { withCredentials: true });

            console.log("SIGNIN SUCCESS:", result.data);

            navigate("/signup");
        } catch (error) {
            console.log("SIGNIN ERROR:", error);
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
                    Sign In to your account to get started with the delicious food
                    deliveries{" "}
                </p>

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


                {/* FORGOT PASSWORD */}
                <div
                    className="text-right mb-4 text-[#ff4d2d] cursor-pointer"
                    onClick={() => navigate("/forgot-password")}
                >Forgot Password
                </div>


                {/* Sign up*/}
                <button
                    onClick={handleSignIn}
                    className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
                >
                    Sign In
                </button>

                {/* Social media*/}
                <button className="w-full mt-4 flex items-center border justify-center gap-2  rounded-lg px-4 py-2 transition duration-200 border-gray-400 hover:bg-gray-100 cursor-pointer">
                    <FcGoogle size={20} />
                    <span>Sign up with Google</span>
                </button>

                <p
                    className="text-center mt-2 cursor-pointer"
                    onClick={() => navigate("/signup")}
                >
                    Want to create a new account?
                    <span className="text-[#ff4d2d]"> Sign Up</span>
                </p>
            </div>
        </div>
    );
};

export default SignIn;
