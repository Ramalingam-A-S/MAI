import mongoose from 'mongoose';

const StockSchema = new mongoose.Schema({
    hospital_id: { type: String, required: true, index: true },
    sku: { type: String, required: true }, // unique per hospital
    name: { type: String, required: true },
    batch_no: String,
    quantity: { type: Number, default: 0 },
    unit: { type: String, default: 'unit' }, // e.g., pcs, bottles, cylinders
    min_threshold: { type: Number, default: 10 }, // warn when <=
    critical_threshold: { type: Number, default: 2 }, // urgent when <=
    preferred_supplier: {
        id: String,
        name: String,
        contact: String
    },
    metadata: { type: Object },
}, { timestamps: true });

StockSchema.index({ hospital_id: 1, sku: 1 }, { unique: true });

export default mongoose.models.Stock || mongoose.model('Stock', StockSchema);
