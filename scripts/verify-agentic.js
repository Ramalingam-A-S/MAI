const axios = require('axios');
const mongoose = require('mongoose');

// Define Schema
const AuditLogSchema = new mongoose.Schema({
    snapshot_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Snapshot', required: true },
    action_type: { type: String, required: true },
    detail: { type: String, required: true },
    priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
    status: { type: String, enum: ['executed', 'queued', 'rejected', 'failed'], required: true },
    timestamp: { type: Date, default: Date.now },
    metadata: { type: mongoose.Schema.Types.Mixed },
    admin_user: { type: String },
});
const AuditLog = mongoose.models.AuditLog || mongoose.model('AuditLog', AuditLogSchema);

const MONGO_URI = 'mongodb://localhost:27017/medcentric';

async function verify() {
    try {
        // 1. Connect to DB
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('Connected to MongoDB');

        // 2. Call API
        const payload = {
            beds_total: 100,
            beds_free: 2, // Critical!
            oxygen_cylinders: 10,
            ventilators: 2,
            doctors_on_shift: 5,
            nurses_on_shift: 10,
            incoming_emergencies: 15, // High inflow
            aqi: 300,
            festival: true
        };

        console.log('Calling /api/analyze with critical data...');
        const res = await axios.post('http://localhost:3001/api/analyze', payload);

        console.log('API Response Status:', res.status);
        console.log('Analysis ID:', res.data._id);

        if (res.data.agent_plan) {
            console.log('SUCCESS: Agent Plan received.');
            console.log('Risk Level:', res.data.risk_level);
            console.log('Plan Steps:', res.data.agent_plan.steps.length);
        } else {
            console.error('FAILURE: No agent_plan in response.');
        }

        // 3. Wait a bit for async execution
        console.log('Waiting for async ActionExecutor...');
        await new Promise(r => setTimeout(r, 3000));

        // 4. Check Audit Logs
        const logs = await AuditLog.find({ snapshot_id: res.data.snapshot_id });
        console.log(`Found ${logs.length} audit logs for this snapshot.`);

        logs.forEach(log => {
            console.log(`- [${log.status}] ${log.action_type}: ${log.detail} (Priority: ${log.priority})`);
        });

        if (logs.length > 0) {
            console.log('SUCCESS: Audit logs verified.');
        } else {
            console.warn('WARNING: No audit logs found. ActionExecutor might have failed or is slow.');
        }

    } catch (error) {
        console.error('Verification Failed:', error.message);
        if (error.response) {
            console.error('API Error Data:', error.response.data);
        }
    } finally {
        await mongoose.disconnect();
    }
}

verify();
