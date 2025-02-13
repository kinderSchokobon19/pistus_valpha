import express from "express";
import mongoose from "mongoose";
import Planning from "../models/plannings.model.js";

const router = express.Router();

router.post('/', async (req, res) => {
    const planning = req.body;
    if (!planning.date || planning.user ||planning.lieu){
        return res.status(400).json({success: false, message: 'Remplissez tous les champs du formulaire svp'})
    }
    const newPlanning = new Planning(planning);

    try{
        await newPlanning.save();
        res.status(201).json({success: true, data: newPlanning});
    } catch(error){
        console.error("Erreur lors de la création du planning", error.message);
        res.status(500).json({success: false, message:'Erreur serveur'})
    }
})

router.delete('/:id', async (req, res) => {
    const {id} = req.params;
    
    try{
        await Planning.findByIdAndDelete(id);
        res.status(200).json({success: true, message: 'planning supprimée'});
    } catch(error){
        res.status(404).json({success: false, message: 'planning non trouvée'});
    }
});

router.get('/', async (req, res) => {
    try{
        const plannings = await Planning.find({});
        res.status(200).json({success: true, data: plannings});
    } catch(error){
        res.status(500).json({success: false, message:'erreur lors du chargement des données'});
    }
});

router.get('/:id', async (req, res) => {
    const {id} = req.params;
    
    try{
        const planning = await Planning.findById(id);
        res.status(200).json({success: true, data: planning});
    } catch(error){
        res.status(404).json({success: false, message: 'planning non trouvée'});
    }
});

export default router;