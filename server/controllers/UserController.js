const UserModel = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

class UserController {
    // REGISTER
    static register = async (req, res) => {
        try {
            const { name, email, password } = req.body;

            const existingUser = await UserModel.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: "Email already exists" });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await UserModel.create({
                name,
                email,
                password: hashedPassword,
            });

            res.status(201).json({
                message: "User registered successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Server error" });
        }
    };

    // LOGIN
    static login = async (req, res) => {
        try {
            const { email, password } = req.body;

            const user = await UserModel.findOne({ email });
            if (!user) {
                return res.status(400).json({ message: "Invalid credentials" });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }

            // Generate JWT
            const token = jwt.sign({ ID: user._id }, 'Sachin@1016jfjsdf', { expiresIn: '1d' });

            // Send token in HTTP-only cookie
            res.cookie("token", token, { httpOnly: true });

            // Send token in response also for frontend localStorage
            res.status(200).json({
                message: "Login successful",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Server error" });
        }
    };

    // PROFILE
    static profile = async (req, res) => {
        try {
            res.status(200).json({ message: "Profile route working", user: req.user });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Server error" });
        }
    };

    // LOGOUT
    static logout = async (req, res) => {
        try {
            res.clearCookie('token');
            res.status(200).json({ message: "Logged out successfully" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Server error" });
        }
    };
}

module.exports = UserController;
