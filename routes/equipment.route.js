import express from "express";
import Equipment from "../models/equipment.model.js";
const routerEquipment = express.Router();

routerEquipment.post('/', async (req, res) => {
    try {
        const equipment = new Equipment(req.body);
        await equipment.save();
        res.status(201).json(equipment);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

routerEquipment.get('/', async (req, res) => {
    try {
        const equipments = await Equipment.find();
        res.json(equipments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

routerEquipment.get('/:id', async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if (!equipment) return res.status(404).json({ message: 'Not found' });
        res.json(equipment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

routerEquipment.delete('/:id', async (req, res) => {
    try {
        await Equipment.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default routerEquipment;