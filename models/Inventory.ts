import mongoose, { Schema, Document } from 'mongoose';

export interface IInventory extends Document {
    hospital_id: string;
    category: 'medicine' | 'blood' | 'equipment';
    name: string;
    quantity: number;
    unit: string;
    threshold: number; // Low stock warning level
    last_updated: Date;
}

const InventorySchema: Schema = new Schema({
    hospital_id: { type: String, required: true, index: true },
    category: { type: String, required: true, enum: ['medicine', 'blood', 'equipment'] },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true },
    threshold: { type: Number, required: true, default: 10 },
    last_updated: { type: Date, default: Date.now }
});

// Compound index to ensure unique items per hospital
InventorySchema.index({ hospital_id: 1, name: 1 }, { unique: true });

export default mongoose.models.Inventory || mongoose.model<IInventory>('Inventory', InventorySchema);
