import React, { useState } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverUrl } from "../App";


{/* STEPS : 1)email enter, 2)OTP enter, 3)password enter*/ }
const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const navigate = useNavigate();
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");


    const handleSendOtp = async () => {
        try {
            const result = await axios.post(`${serverUrl}/api/auth/send-otp`, { email }, { withCredentials: true });
            setStep(2);
            console.log(result);
        }
        catch (error) {
            console.log(error);
        }
    };


    const handleVerifyOtp = async () => {
        try {
            const result = await axios.post(`${serverUrl}/api/auth/verify-otp`, { email, otp }, { withCredentials: true });
            setStep(3);
            console.log(result);
        }
        catch (error) {
            console.log(error);
        }
    };


    const handleResetPassword = async () => {
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        try {
            const result = await axios.post(`${serverUrl}/api/auth/reset-password`, { email, newPassword }, { withCredentials: true });
            navigate("/signin");
            console.log(result);
        }
        catch (error) {
            console.log(error);
        }
    };



    return (
        <div className='flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]'>
            <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8'>
                <div className='flex items-center gap-4 mb-4'>
                    <IoMdArrowRoundBack size={30} className='text-[#ff4d2d] cursor-pointer' onClick={() => navigate("/signin")} />
                    <h1 className='text-2xl font-bold text-center text-[#ff4d2d]'>Forgot Password</h1>
                </div>

                {step == 1 &&
                    <div>
                        {/*email*/}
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

                            />
                        </div>

                        <button
                            onClick={handleSendOtp}
                            className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
                        >
                            Send OTP
                        </button>
                    </div>}


                {step == 2 &&
                    <div>
                        {/*OTP*/}
                        <div className="mb-4">
                            <label
                                htmlFor="otp"
                                className="text-gray-700 block font-medium mb-1"
                            >
                                OTP
                            </label>
                            <input
                                type="text"
                                onChange={(e) => setOtp(e.target.value)}
                                value={otp}
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                                placeholder="Enter your OTP"

                            />
                        </div>

                        <button
                            onClick={handleVerifyOtp}
                            className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
                        >
                            Verify OTP
                        </button>
                    </div>}


                {step == 3 &&
                    <div>
                        {/*REST PASSWORD*/}
                        <div className="mb-4">
                            <label
                                htmlFor="new-password"
                                className="text-gray-700 block font-medium mb-1"
                            >
                                New Password
                            </label>
                            <input
                                type="password"
                                onChange={(e) => setNewPassword(e.target.value)}
                                value={newPassword}
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                                placeholder="Enter new password"

                            />
                        </div>

                        <div>
                            {/*CONFIRM PASSWORD*/}
                            <div className="mb-4">
                                <label
                                    htmlFor="confirm-password"
                                    className="text-gray-700 block font-medium mb-1"
                                >
                                    Confirm Password
                                </label>
                                <input
                                    type="password"
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    value={confirmPassword}
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500"
                                    placeholder="Enter confirm password"

                                />
                            </div>
                        </div>

                        <button
                            onClick={handleResetPassword}
                            className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
                        >
                            Reset Password
                        </button>
                    </div>}

            </div>
        </div>
    )
}

export default ForgotPassword