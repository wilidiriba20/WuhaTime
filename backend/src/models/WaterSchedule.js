// models/WaterSchedule.js
import mongoose from "mongoose";

const waterScheduleSchema = new mongoose.Schema({
    region: String,
    zone: String,
    woreda: String,
    kebele: String,
    date: Date,
    startTime: String,
    endTime: String,
    status: { type: String, enum: ["scheduled", "completed", "canceled"], default: "scheduled" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("WaterSchedule", waterScheduleSchema);
