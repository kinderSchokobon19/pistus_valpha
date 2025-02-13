import express from "express";
import Meal from "../models/meal.model.js";

const MealRouter = express.Router();


MealRouter.get("/", async (req, res) => {
    try {
        const meals = await Meal.find();
        res.status(200).json(meals);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving meals", error });
    }
});


MealRouter.get("/:id", async (req, res) => {
    try {
        const meal = await Meal.findById(req.params.id);
        if (!meal) {
            return res.status(404).json({ message: "Meal not found" });
        }
        res.status(200).json(meal);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving meal", error });
    }
});

MealRouter.post("/", async (req, res) => {
    try {
        const newMeal = new Meal(req.body);
        const savedMeal = await newMeal.save();
        res.status(201).json(savedMeal);
    } catch (error) {
        res.status(400).json({ message: "Error creating meal", error });
    }
});

MealRouter.put("/:id", async (req, res) => {
    try {
        const updatedMeal = await Meal.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedMeal) {
            return res.status(404).json({ message: "Meal not found" });
        }
        res.status(200).json(updatedMeal);
    } catch (error) {
        res.status(400).json({ message: "Error updating meal", error });
    }
});

MealRouter.delete("/:id", async (req, res) => {
    try {
        const deletedMeal = await Meal.findByIdAndDelete(req.params.id);
        if (!deletedMeal) {
            return res.status(404).json({ message: "Meal not found" });
        }
        res.status(200).json({ message: "Meal deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting meal", error });
    }
});

export default MealRouter;
