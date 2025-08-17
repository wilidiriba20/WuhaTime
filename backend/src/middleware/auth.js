import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]; // get token from header
    if (!token) return res.status(401).json({ message: "Access Denied. No token provided." });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // store user info in request
        next();
    } catch (error) {
        res.status(400).json({ message: "Invalid token" });
    }
};

// Middleware to verify if the user is an authority
export const verifyAuthority = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.role !== "authority") {
            return res.status(403).json({ message: "Access denied. Not an authority." });
        }

        next(); // user is authority, continue
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
