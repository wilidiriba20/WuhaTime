import express from "express";
import { createSchedule, getSchedules } from "../controllers/scheduleController.js";
import { verifyToken, verifyAuthority } from "../middleware/auth.js";

const router = express.Router();

// Only authority can create schedule
router.post("/", verifyToken, verifyAuthority, createSchedule);

// Anyone logged in can see schedules
router.get("/", verifyToken, getSchedules);

export default router;
