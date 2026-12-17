
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendOtpEmail = async (to, otp) => {
    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: to,
        subject: "Reset Your Password",
        html: `
            <h2>Password Reset</h2>
            <p>Your OTP for password reset is:
            <strong>${otp}</strong></p>
            <p>It will expire in 5 minutes.</p>
        `
    });
};
