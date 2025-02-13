import express from "express";
import SkipassOptions from "../models/skipassOptions.model.js";

const WacsEventRouter = express.Router();


WacsEventRouter.get("/", async (req, res) => {
    try {
        const skipassOptions = await SkipassOptions.find();
        res.status(200).json(skipassOptions);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving skipass options", error });
    }
});


WacsEventRouter.get("/:id", async (req, res) => {
    try {
        const skipassOption = await SkipassOptions.findById(req.params.id);
        if (!skipassOption) {
            return res.status(404).json({ message: "Skipass option not found" });
        }
        res.status(200).json(skipassOption);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving skipass option", error });
    }
});


WacsEventRouter.post("/", async (req, res) => {
    try {
        const newSkipassOption = new SkipassOptions(req.body);
        const savedSkipassOption = await newSkipassOption.save();
        res.status(201).json(savedSkipassOption);
    } catch (error) {
        res.status(400).json({ message: "Error creating skipass option", error });
    }
});


WacsEventRouter.put("/:id", async (req, res) => {
    try {
        const updatedSkipassOption = await SkipassOptions.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedSkipassOption) {
            return res.status(404).json({ message: "Skipass option not found" });
        }
        res.status(200).json(updatedSkipassOption);
    } catch (error) {
        res.status(400).json({ message: "Error updating skipass option", error });
    }
});


WacsEventRouter.delete("/:id", async (req, res) => {
    try {
        const deletedSkipassOption = await SkipassOptions.findByIdAndDelete(req.params.id);
        if (!deletedSkipassOption) {
            return res.status(404).json({ message: "Skipass option not found" });
        }
        res.status(200).json({ message: "Skipass option deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting skipass option", error });
    }
});

export default WacsEventRouter;
