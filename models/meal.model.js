import mongoose from "mongoose";

const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];

const mealSchema = new mongoose.Schema({
    entry: {
        type: String,
        required: true
    },
    main: {
        type: String,
        required: true
    },
    dessert: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: mealTypes,
        required: true
    },
    date: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

const Meal = mongoose.model('Meal', mealSchema);

export default Meal;
