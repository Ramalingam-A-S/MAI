import mongoose from 'mongoose';

const AuditLogSchema = new mongoose.Schema({
    snapshot_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Snapshot', required: true },
    action_type: { type: String, required: true },
    detail: { type: String, required: true },
    priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
    status: { type: String, enum: ['executed', 'queued', 'rejected', 'failed'], required: true },
    timestamp: { type: Date, default: Date.now },
    metadata: { type: mongoose.Schema.Types.Mixed },
    admin_user: { type: String }, // Optional, if manually approved
});

export default mongoose.models.AuditLog || mongoose.model('AuditLog', AuditLogSchema);
