import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register normal citizen
export const registerUser = async (req, res) => {
    const { name, email, password, region, zone, woreda, kebele } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "citizen", // cannot set role manually
            region,
            zone,
            woreda,
            kebele
        });
        res.status(201).json({ message: "Citizen registered", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create authority user (protected route)
export const createAuthority = async (req, res) => {
    const { name, email, password, region, zone, woreda, kebele } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "authority",
            region,
            zone,
            woreda,
            kebele
        });
        res.status(201).json({ message: "Authority user created", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.json({ message: "Login successful", token, role: user.role });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all users (only authority)
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
