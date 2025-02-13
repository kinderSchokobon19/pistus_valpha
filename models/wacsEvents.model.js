import mongoose from "mongoose";
import { Schema } from "mongoose";
import { EventType } from "@/models/EventType"; // Assure-toi que l'importation est correcte selon ta structure de projet

// Schéma pour WacsEvent
const wacsEventSchema = new Schema({
    id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    start_date: {
        type: Date,
        required: true,
    },
    end_date: {
        type: Date,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image_url: {
        type: String,
        required: true,
    },
    type: {
        type: String, // Assuming EventType is a string, adjust if it's an enum or another type
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    nb_places: {
        type: Number,
        required: true,
    },
    sg: {
        type: Boolean,
        required: true,
    },
    sg_date: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true, // Optionnel, ajoute des champs `createdAt` et `updatedAt`
});

// Création du modèle Mongoose pour WacsEvent
const WacsEvent = mongoose.model('WacsEvent', wacsEventSchema);

export default WacsEvent;