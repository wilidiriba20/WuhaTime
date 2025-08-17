import express from "express";
import { createReport, getReports } from "../controllers/reportController.js";
import { verifyToken, verifyAuthority } from "../middleware/auth.js";

const router = express.Router();

// Any logged-in user can create a report
router.post("/", verifyToken, createReport);

// Only authority can view all reports
router.get("/", verifyToken, verifyAuthority, getReports);

export default router;
