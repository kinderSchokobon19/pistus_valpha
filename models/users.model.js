import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: { // hashed
        type: String,
        required: true
    },
    firstname: {
        type: String,
    },
    lastname: {
        type: String,
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verificationCode: {
        type: String,
    },
    verificationExpires: {
        type: Date
    },
    room: {
        type: String,
    },
    status : {
        type: String,
    },
    contacts: {
        type: String,
    },
    regime: {
        type: String,
    }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

export default User;