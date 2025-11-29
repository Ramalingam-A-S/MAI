import mongoose from 'mongoose';

const HospitalSchema = new mongoose.Schema({
    hospital_id: { type: String, required: true, unique: true },
    name: String,
    location: {
        lat: Number,
        lng: Number,
        address: String
    },
    contact: {
        name: String,
        phone: String,
        email: String
    }
}, { timestamps: true });

export default mongoose.models.Hospital || mongoose.model('Hospital', HospitalSchema);
