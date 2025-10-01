import express from "express";
import Profile from "../models/profil.model.js";
const { verifyToken } = require('./auth.middleware.js');
const Profilerouter = express.Router();


Profilerouter.get("/", verifyToken, async (req, res) => {
    try {
        const profiles = await Profile.find().populate("me emergency_contact apartment equipment skipass_options activities");
        res.status(200).json(profiles);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving profiles", error });
    }
});


Profilerouter.get("/:id", verifyToken, async (req, res) => {
    try {
        const profile = await Profile.findById(req.params.id).populate("me emergency_contact apartment equipment skipass_options activities");
        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving profile", error });
    }
});


Profilerouter.post("/", verifyToken, async (req, res) => {
    try {
        const newProfile = new Profile(req.body);
        const savedProfile = await newProfile.save();
        res.status(201).json(savedProfile);
    } catch (error) {
        res.status(400).json({ message: "Error creating profile", error });
    }
});


Profilerouter.put("/:id", verifyToken, async (req, res) => {
    try {
        const updatedProfile = await Profile.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate("me emergency_contact apartment equipment skipass_options activities");
        if (!updatedProfile) {
            return res.status(404).json({ message: "Profile not found" });
        }
        res.status(200).json(updatedProfile);
    } catch (error) {
        res.status(400).json({ message: "Error updating profile", error });
    }
});


Profilerouter.delete("/:id", verifyToken, async (req, res) => {
    try {
        const deletedProfile = await Profile.findByIdAndDelete(req.params.id);
        if (!deletedProfile) {
            return res.status(404).json({ message: "Profile not found" });
        }
        res.status(200).json({ message: "Profile deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting profile", error });
    }
});

export default Profilerouter;
