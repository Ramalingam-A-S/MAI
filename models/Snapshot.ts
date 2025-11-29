import mongoose, { Schema, Document } from 'mongoose';

export interface ISnapshot extends Document {
    hospital_id: string;
    timestamp: Date;
    beds_total: number;
    beds_free: number;
    oxygen_cylinders: number;
    ventilators: number;
    doctors_on_shift: number;
    nurses_on_shift: number;
    incoming_emergencies: number;
    aqi: number;
    festival: boolean;
    news_summary?: string;
    analyzed?: boolean;
}

const SnapshotSchema: Schema = new Schema({
    hospital_id: { type: String, required: true, index: true },
    timestamp: { type: Date, default: Date.now, index: true },
    beds_total: { type: Number, required: true },
    beds_free: { type: Number, required: true },
    oxygen_cylinders: { type: Number, required: true },
    ventilators: { type: Number, required: true },
    doctors_on_shift: { type: Number, required: true },
    nurses_on_shift: { type: Number, required: true },
    incoming_emergencies: { type: Number, required: true },
    aqi: { type: Number, required: true },
    festival: { type: Boolean, default: false },
    news_summary: { type: String },
    analyzed: { type: Boolean, default: false, index: true },
});

export default mongoose.models.Snapshot || mongoose.model<ISnapshot>('Snapshot', SnapshotSchema);
