// models/Report.js
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
    scheduleId: { type: mongoose.Schema.Types.ObjectId, ref: "WaterSchedule" },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    issue: String,
    status: { type: String, enum: ["pending", "reviewed", "resolved"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);
