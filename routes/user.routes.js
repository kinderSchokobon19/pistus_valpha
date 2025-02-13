import express from "express";
import mongoose from "mongoose";
import User from "../models/users.model.js";

const router = express.Router();

router.post('/', async (req, res) => {
    const user = req.body;
    user.effectue = false;

    if (!user.nom || !user.prenom || !user.mail || !user.room || !user.status || !user.regime){
        return res.status(400).json({success: false, message: 'Remplissez tous les champs du formulaire svp'})
    }

    const newUser = new User(user);

    try{
        await newUser.save();
        res.status(201).json({success: true, data: newUser});
    } catch(error){
        console.error("Erreur lors de la création de l'utilisateur", error.message);
        res.status(500).json({success: false, message:'Erreur serveur'})
    }
});

router.delete('/:id', async (req, res) => {
    const {id} = req.params;
    
    try{
        await User.findByIdAndDelete(id);
        res.status(200).json({success: true, message: 'utilisateur supprimée'});
    } catch(error){
        res.status(404).json({success: false, message: 'utilisateur non trouvée'});
    }
});

router.get('/', async (req, res) => {
    try{
        const users = await User.find({});
        res.status(200).json({success: true, data: users});
    } catch(error){
        res.status(500).json({success: false, message:'erreur lors du chargement des données'});
    }
});

export default router;