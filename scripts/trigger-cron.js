const axios = require('axios');
const mongoose = require('mongoose');
// require('dotenv').config({ path: '.env.local' });

const API_URL = 'http://localhost:3001/api/cron/analyze';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/medcentric';

async function runCronTest() {
    console.log('🚀 Starting Cron Job Test...');

    // 1. Insert a test snapshot (if DB is available)
    let snapshotId;
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB');

        const SnapshotSchema = new mongoose.Schema({
            hospital_id: String,
            timestamp: Date,
            beds_total: Number,
            beds_free: Number,
            oxygen_cylinders: Number,
            ventilators: Number,
            doctors_on_shift: Number,
            nurses_on_shift: Number,
            incoming_emergencies: Number,
            aqi: Number,
            festival: Boolean,
            analyzed: { type: Boolean, default: false }
        });

        // Use existing model if compiled, or compile it
        const Snapshot = mongoose.models.Snapshot || mongoose.model('Snapshot', SnapshotSchema);

        console.log('Creating test snapshot...');
        const snapshot = await Snapshot.create({
            hospital_id: 'CRON_TEST_HOSPITAL',
            timestamp: new Date(Date.now() - 120 * 1000), // 2 mins ago (so it's picked up)
            beds_total: 100,
            beds_free: 5, // Critical low
            oxygen_cylinders: 10,
            ventilators: 2,
            doctors_on_shift: 5,
            nurses_on_shift: 10,
            incoming_emergencies: 20, // High inflow
            aqi: 350, // Hazardous
            festival: true,
            analyzed: false
        });
        snapshotId = snapshot._id;
        console.log(`✅ Created Snapshot: ${snapshotId}`);

    } catch (err) {
        console.warn('⚠️ DB Connection/Creation Failed:', err.message);
        console.warn('Skipping DB setup, will try calling API anyway (might return "No snapshots").');
    }

    // 2. Call Cron Endpoint
    try {
        console.log(`Calling ${API_URL}...`);
        const response = await axios.get(API_URL);
        console.log('✅ Cron Job Response:', response.data);

        if (response.data.processed > 0) {
            console.log('🎉 SUCCESS: Cron job processed snapshots!');
        } else {
            console.log('ℹ️ Cron job ran but found no snapshots (expected if DB failed).');
        }

    } catch (error) {
        console.error('❌ Cron Job Request Failed:', error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        }
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }
    }
}

runCronTest();
