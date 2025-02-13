import express from "express";
import mongoose from "mongoose";
import Annonce from "../models/annonces.model.js";

const router = express.Router();

router.post('/', async (req, res) => {
    const annonce = req.body;
    if (!annonce.nom || !annonce.content){
        return res.status(400).json({success: false, message: 'Remplissez tous les champs du formulaire svp'})
    }
    const newAnnonce = new Annonce(annonce);

    try{
        await newAnnonce.save();
        res.status(201).json({success: true, data: newAnnonce});
    } catch(error){
        console.error("Erreur lors de la création de l'annonce", error.message);
        res.status(500).json({success: false, message:'Erreur serveur'})
    }
})

router.delete('/:id', async (req, res) => {
    const {id} = req.params;
    
    try{
        await Annonce.findByIdAndDelete(id);
        res.status(200).json({success: true, message: 'annonce supprimée'});
    } catch(error){
        res.status(404).json({success: false, message: 'annonce non trouvée'});
    }
});

router.get('/', async (req, res) => {
    try{
        const annonces = await Annonce.find({});
        res.status(200).json({success: true, data: annonces});
    } catch(error){
        res.status(500).json({success: false, message:'erreur lors du chargement des données'});
    }
});

router.get('/:id', async (req, res) => {
    const {id} = req.params;
    
    try{
        const annonce = await Annonce.findById(id);
        res.status(200).json({success: true, data: annonce});
    } catch(error){
        res.status(404).json({success: false, message: 'annonce non trouvée'});
    }
});

export default router;