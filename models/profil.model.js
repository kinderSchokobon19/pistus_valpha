import mongoose from "mongoose";

const coursOptions = ['None', 'Beginner', 'Freeride'];
const insurancesOptions = ['Snow', 'Cancellation', 'Equipment'];

const profileSchema = new mongoose.Schema({
    me: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Contact',
        required: true
    },
    emergency_contact: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Contact',
        required: true
    },
    staff: {
        type: Boolean,
        required: true
    },
    admin: {
        type: Boolean,
        required: true
    },
    apartment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Apartment',
        required: true
    },
    equipment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Equipment',
        required: true
    },
    skipass_options: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SkipassOptions',
        required: true
    },
    cours: [{
        type: String,
        enum: coursOptions
    }],
    insurances: [{
        type: String,
        enum: insurancesOptions
    }],
    activities: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'WacsEvent'
    }]
}, {
    timestamps: true
});

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;