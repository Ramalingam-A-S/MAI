import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

// Load env from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import Hospital from '../lib/models/Hospital';
import Stock from '../lib/models/Stock';
import Snapshot from '../models/Snapshot';
import Analysis from '../models/Analysis';

const MONGODB_URI = process.env.MONGO_URI;

if (!MONGODB_URI) {
    console.error('Please define the MONGO_URI environment variable inside .env.local');
    process.exit(1);
}

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI as string);
        console.log('Connected to MongoDB');

        // 1. Seed Hospital
        const hospitalData = {
            hospital_id: 'MED-CENTRAL-001',
            name: 'City General Hospital',
            location: {
                lat: 28.6139,
                lng: 77.2090,
                address: 'Connaught Place, New Delhi'
            },
            contact: {
                phone: '+91-11-2345-6789',
                email: 'admin@citygeneral.com'
            },
            total_beds: 100,
            specialties: ['Cardiology', 'Trauma', 'Pulmonology']
        };

        await Hospital.findOneAndUpdate(
            { hospital_id: hospitalData.hospital_id },
            hospitalData,
            { upsert: true, new: true }
        );
        console.log('✅ Hospital seeded');

        // 2. Seed Stocks (from test_stock_high.json logic)
        const stocks = [
            {
                hospital_id: 'MED-CENTRAL-001',
                sku: 'OXY-10L',
                name: 'Oxygen Cylinder 10L',
                batch_no: 'B123',
                quantity: 15, // Low but not critical
                unit: 'cyl',
                min_threshold: 10,
                critical_threshold: 2,
                preferred_supplier: { name: 'GasCo', contact: 'supplier@gasco.com' }
            },
            {
                hospital_id: 'MED-CENTRAL-001',
                sku: 'PARA-500',
                name: 'Paracetamol 500mg',
                quantity: 500,
                unit: 'tabs',
                min_threshold: 100,
                critical_threshold: 20
            },
            {
                hospital_id: 'MED-CENTRAL-001',
                sku: 'VENT-001',
                name: 'Portable Ventilator',
                quantity: 2,
                unit: 'pcs',
                min_threshold: 2,
                critical_threshold: 1
            }
        ];

        for (const stock of stocks) {
            await Stock.findOneAndUpdate(
                { hospital_id: stock.hospital_id, sku: stock.sku },
                stock,
                { upsert: true }
            );
        }
        console.log('✅ Stocks seeded');

        // 3. Seed Historical Snapshots (for Inflow Chart)
        const now = new Date();
        const historyData = [
            { offset: -5, count: 5, aqi: 150 },  // 10:00
            { offset: -4, count: 8, aqi: 180 },  // 11:00
            { offset: -3, count: 12, aqi: 300 }, // 12:00
            { offset: -2, count: 7, aqi: 200 },  // 13:00
            { offset: -1, count: 4, aqi: 120 },  // 14:00
        ];

        for (const h of historyData) {
            const time = new Date(now);
            time.setHours(time.getHours() + h.offset);

            await Snapshot.create({
                hospital_id: 'MED-CENTRAL-001',
                timestamp: time,
                beds_total: 100,
                beds_free: 20 + Math.floor(Math.random() * 10),
                oxygen_cylinders: 40,
                ventilators: 5,
                doctors_on_shift: 10,
                nurses_on_shift: 20,
                incoming_emergencies: h.count,
                aqi: h.aqi,
                festival: false,
                source: 'SEED_HISTORY'
            });
        }
        console.log('✅ Historical snapshots seeded');

        // 4. Seed Latest Snapshot (High Load Scenario)
        const snapshotData = {
            hospital_id: 'MED-CENTRAL-001',
            timestamp: now,
            beds_total: 100,
            beds_free: 5, // Critical
            oxygen_cylinders: 15,
            ventilators: 0,
            doctors_on_shift: 8,
            nurses_on_shift: 15,
            incoming_emergencies: 15, // High (15:00 equivalent)
            aqi: 350,
            festival: true,
            source: 'SEED'
        };

        const snapshot = await Snapshot.create(snapshotData);
        console.log('✅ Latest Snapshot seeded');

        // 5. Seed Initial Analysis
        await Analysis.create({
            snapshot_id: snapshot._id,
            timestamp: new Date(),
            risk_level: 'high',
            predicted_additional_patients_6h: 25,
            recommended_actions: [
                'Activate overflow ward',
                'Request 10 oxygen cylinders from St. Marys',
                'Cancel elective surgeries'
            ],
            confidence_score: 0.92,
            reasoning: 'High incoming load + Poor AQI + Festival crowd.',
            is_fallback: false
        });
        console.log('✅ Analysis seeded');

        console.log('🎉 Database seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
