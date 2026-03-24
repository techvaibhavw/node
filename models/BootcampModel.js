import mongoose from "mongoose";

const BootcampSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    completed: {
        type: Boolean,
        required: true, 
        default: false
    }  
});

export default mongoose.model('BootcampModel', BootcampSchema)