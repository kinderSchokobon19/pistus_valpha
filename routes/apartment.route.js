import express from "express";
import Apartment from "../models/apartment.model.js";
const routerApartment = express.Router();

routerApartment.post('/', async (req, res) => {
    try {
        const apartment = new Apartment(req.body);
        await apartment.save();
        res.status(201).json(apartment);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

routerApartment.get('/', async (req, res) => {
    try {
        const apartments = await Apartment.find();
        res.json(apartments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

routerApartment.get('/:id', async (req, res) => {
    try {
        const apartment = await Apartment.findById(req.params.id);
        if (!apartment) return res.status(404).json({ message: 'Not found' });
        res.json(apartment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

routerApartment.delete('/:id', async (req, res) => {
    try {
        await Apartment.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default routerApartment;