import mongoose from "mongoose";

const equipmentTypes = ['Ski', 'Snowboard', 'Ski boots', 'Snowboard boots', 'Helmet', 'Ski poles', 'Racquette'];
const equipmentQualities = ['Eco', 'Discovery', 'Sensation', 'Excellence'];

const equipmentSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: equipmentTypes,
        required: true
    },
    quality: {
        type: String,
        enum: equipmentQualities,
        default: ''
    }
}, {
    timestamps: true
});

const Equipment = mongoose.model('Equipment', equipmentSchema);

export default Equipment;
