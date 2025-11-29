import mongoose, { Schema, Document } from 'mongoose';

export interface IAnalysis extends Document {
    snapshot_id: mongoose.Types.ObjectId;
    timestamp: Date;
    risk_level: 'low' | 'medium' | 'high' | 'critical';
    predicted_additional_patients_6h: number;
    recommended_actions: string[];
    alert_message?: string;
    confidence_score: number;
    reasoning: string;
    simulated_outcomes?: any;
    is_fallback: boolean;
}

const AnalysisSchema: Schema = new Schema({
    snapshot_id: { type: Schema.Types.ObjectId, ref: 'Snapshot', required: true },
    timestamp: { type: Date, default: Date.now },
    risk_level: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        required: true
    },
    predicted_additional_patients_6h: { type: Number, required: true },
    recommended_actions: [{ type: String }],
    alert_message: { type: String },
    confidence_score: { type: Number, required: true, min: 0, max: 1 },
    reasoning: { type: String },
    simulated_outcomes: { type: Schema.Types.Mixed },
    is_fallback: { type: Boolean, default: false },
});

export default mongoose.models.Analysis || mongoose.model<IAnalysis>('Analysis', AnalysisSchema);
