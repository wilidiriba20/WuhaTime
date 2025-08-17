// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, enum: ["citizen", "authority", "admin"], default: "citizen" },
    region: String,
    zone: String,
    woreda: String,
    kebele: String,
}, { timestamps: true });

export default mongoose.model("User", userSchema);
