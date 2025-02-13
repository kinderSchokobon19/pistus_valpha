import mongoose from "mongoose";

const annonceSchema =  new mongoose.Schema({
    nom: {
        type: String,
        required: true
    },
    lieu:{
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
}, {
    timestamps: true
})

const Annonce = mongoose.model('Annonce', annonceSchema);

export default Annonce;