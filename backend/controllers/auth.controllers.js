import User from "../models/user.model.js";
import { sendOtpEmail } from "../utils/mail.js";
import genToken from "../utils/token.js";
import bcrypt from "bcryptjs";

// Sign up contoller
export const signUp = async (req, res) => {
    try {
        const { fullName, email, password, mobile, role } = req.body;

        // Check if all fields are provided
        if (!fullName || !email || !password || !mobile || !role) {
            return res.status(400).json({
                message: "All fields are required!",
            });
        }

        // Check if user already exists
        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "User already exists!",
            });
        }

        // Check password length
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be of at least 6 characters",
            });
        }

        // Check mobile length
        if (mobile.length < 10) {
            return res.status(400).json({
                message: "Mobile number must be of at least 10 digits",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        user = await User.create({
            fullName,
            email,
            password: hashedPassword,
            mobile,
            role,
        });

        // Create JWT
        const token = await genToken(user._id);

        // Set cookie
        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
        });

        return res.status(201).json({
            message: "User created successfully",
            user,
        });

    } catch (error) {
        return res.status(500).json({
            message: `Error signing up: ${error.message}`,
        });
    }
};



export const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user using email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User does not exist"
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        // Generate JWT token
        const token = await genToken(user._id);

        // Set cookie
        res.cookie("token", token, {
            secure: false,
            sameSite: "lax",
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Signed In successfully",
            user
        });

    } catch (err) {
        return res.status(500).json({
            message: `Error signing in: ${err.message}`
        });
    }
};



export const signOut = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "log out successfully!" })
    }
    catch (err) {
        return res.status(500).json({ message: `Error signing in: ${err}` })
    }
}

export const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found!"
            });
        }

        const otp = Math.floor(1000 + Math.random() * 9000).toString();

        user.resetOtp = otp;
        user.OtpExpires = Date.now() + 5 * 60 * 1000;
        user.isOtpVerified = false;

        await user.save();

        await sendOtpEmail(email, otp);

        return res.status(200).json({
            message: "OTP sent successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: `Error sending OTP: ${error.message}`
        });
    }
};


export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });

        if (!user || user.resetOtp !== otp || user.OtpExpires < Date.now()) {
            return res.status(400).json({
                message: "Invalid/Expired OTP!"
            });
        }

        user.isOtpVerified = true;
        user.resetOtp = null;
        user.OtpExpires = null;

        await user.save();

        return res.status(200).json({
            message: "OTP verified successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: `Error verifying OTP: ${error.message}`
        });
    }
};


export const resetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        const user = await User.findOne({ email });

        if (!user || user.isOtpVerified !== true) {
            return res.status(400).json({
                message: "OTP verification required!"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.isOtpVerified = false;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: `Error resetting password: ${error.message}`
        });
    }
};