import mongoose from "mongoose";

const validDays = [3, 5, 6];

const skipassOptionsSchema = new mongoose.Schema({
    skipass: {
        type: Boolean,
        required: true
    },
    days: {
        type: Number,
        enum: validDays,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    start: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

const SkipassOptions = mongoose.model('SkipassOptions', skipassOptionsSchema);

export default SkipassOptions;