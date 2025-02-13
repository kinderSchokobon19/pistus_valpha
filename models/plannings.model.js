import mongoose from "mongoose";

const planningSchema =  new mongoose.Schema({
    user: {
        type: String,
        required: true
    },
    type:{
        type: String,
        required: true
    },
    staffs: {
        type: Array,
        required: true
    },
}, {
    timestamps: true
})

const Planning = mongoose.model('Planning', planningSchema);

export default Planning;