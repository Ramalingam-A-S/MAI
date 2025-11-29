import mongoose from 'mongoose';

const AlertSchema = new mongoose.Schema({
    hospital_id: String,
    sku: String,
    message: String,
    level: { type: String, enum: ['info', 'warning', 'critical'], default: 'warning' },
    handled: { type: Boolean, default: false },
    meta: Object
}, { timestamps: true });

export default mongoose.models.Alert || mongoose.model('Alert', AlertSchema);
