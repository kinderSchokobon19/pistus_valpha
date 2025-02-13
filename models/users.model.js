import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    nom:{
        type: String,
        required: true
    },
    prenom:{
        type: String,
        required: true
    },
    mail:{
        type: String,
        required: true
    },
    room: {
        type: String,
        required: true
    },
    status : {
        type: String,
        required: true
    },
    contacts: {
        type: String,
        required: false
    },
    regime: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

export default User;