import express from "express";
import EventType from "../models/eventType.model.js";

const eventTypeRouter = express.Router();


eventTypeRouter.get("/", async (req, res) => {
    try {
        const eventTypes = await EventType.find();
        res.status(200).json(eventTypes);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving event types", error });
    }
});

eventTypeRouter.get("/:id", async (req, res) => {
    try {
        const eventType = await EventType.findById(req.params.id);
        if (!eventType) {
            return res.status(404).json({ message: "Event type not found" });
        }
        res.status(200).json(eventType);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving event type", error });
    }
});


eventTypeRouter.post("/", async (req, res) => {
    try {
        const newEventType = new EventType(req.body);
        const savedEventType = await newEventType.save();
        res.status(201).json(savedEventType);
    } catch (error) {
        res.status(400).json({ message: "Error creating event type", error });
    }
});


eventTypeRouter.put("/:id", async (req, res) => {
    try {
        const updatedEventType = await EventType.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedEventType) {
            return res.status(404).json({ message: "Event type not found" });
        }
        res.status(200).json(updatedEventType);
    } catch (error) {
        res.status(400).json({ message: "Error updating event type", error });
    }
});


eventTypeRouter.delete("/:id", async (req, res) => {
    try {
        const deletedEventType = await EventType.findByIdAndDelete(req.params.id);
        if (!deletedEventType) {
            return res.status(404).json({ message: "Event type not found" });
        }
        res.status(200).json({ message: "Event type deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting event type", error });
    }
});

export default eventTypeRouter;
