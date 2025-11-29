import mongoose from 'mongoose';

const TxSchema = new mongoose.Schema({
    hospital_id: String,
    sku: String,
    change: Number, // + for add, - for consume
    reason: String, // e.g., 'consumption','order_received','manual_adjust'
    user_id: String,
}, { timestamps: true });

export default mongoose.models.StockTransaction || mongoose.model('StockTransaction', TxSchema);
