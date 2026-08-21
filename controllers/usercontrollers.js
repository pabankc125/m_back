import User from "../models/User.js";
import jwt from "jsonwebtoken";


// =========================
// USER SIGNUP
// =========================
export const userSignup = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        await User.create({
            username,
            email,
            password
        });

        return res.status(201).json({
            status: "success",
            message: "Successfully Registered"
        });

    } catch (error) {
        console.log("🔥 SIGNUP ERROR:", error);

        return res.status(400).json({
            status: "error",
            message: error.message
        });
    }
};


// =========================
// USER LOGIN
// =========================
export const userLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        if (user.password !== password) {
            return res.status(401).json({
                status: "error",
                message: "Invalid password"
            });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                userId: user._id,
                isAdmin: user.isAdmin
            },
            "toky",
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            status: "success",
            message: "Login successful",
            token: token
        });

    } catch (error) {
        console.log("🔥 LOGIN ERROR:", error);

        return res.status(500).json({
            status: "error",
            message: error.message
        });
    }
};