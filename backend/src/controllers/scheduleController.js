import WaterSchedule from "../models/WaterSchedule.js";

// Create water schedule
export const createSchedule = async (req, res) => {
    try {
        const schedule = await WaterSchedule.create(req.body);
        res.status(201).json(schedule);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all schedules
export const getSchedules = async (req, res) => {
    try {
        const schedules = await WaterSchedule.find();
        res.json(schedules);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
