import mongoose from "mongoose";

const mealChoices = ['None', 'Classical', 'Meat'];

const apartmentSchema = new mongoose.Schema({
    adress: {
        type: String,
        required: true
    },
    number: {
        type: Number,
        required: true
    },
    floor: {
        type: Number,
        required: true
    },
    building: {
        type: String,
        required: true
    },
    size: {
        type: Number,
        required: true
    },
    
    breakfast: {
        type: Boolean,
        required: true
    },
    meal: {
        type: String,
        enum: mealChoices,
        required: true
    },
    soft: {
        type: Number,
        required: true
    },
    big_beer_pack: {
        type: Number,
        required: true
    },
    small_beer_pack: {
        type: Number,
        required: true
    },
    pleasure_pack: {
        type: Number,
        required: true
    },
    supplies: {
        type: Boolean,
        required: true
    }
}, {
    timestamps: true
});

const Apartment = mongoose.model('Apartment', apartmentSchema);

export default Apartment;
