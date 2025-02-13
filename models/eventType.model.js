import mongoose from "mongoose";

const eventTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    img_url: {
        type: String,
        default: ''
    },
    Ionicon_name: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

const EventType = mongoose.model('EventType', eventTypeSchema);

export default EventType;
