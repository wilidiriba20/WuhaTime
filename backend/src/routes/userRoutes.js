import express from "express";
import { registerUser, createAuthority, loginUser, getUsers } from "../controllers/userController.js";
import { verifyToken, verifyAuthority } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Authority protected routes
router.post("/authority", verifyToken, verifyAuthority, createAuthority);
router.get("/all", verifyToken, verifyAuthority, getUsers);

// Authority routes
router.post("/create-authority", verifyToken, verifyAuthority, async (req, res) => {
    // This will create a new authority user
    const { name, email, password, region, zone, woreda, kebele } = req.body;
    try {
        const bcrypt = await import("bcryptjs");
        const User = (await import("../models/User.js")).default;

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
        res.status(201).json({ message: "Authority registered", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
