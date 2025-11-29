import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Analysis from '@/models/Analysis';
import Snapshot from '@/models/Snapshot';

export async function GET() {
    try {
        await dbConnect();

        // Fetch the latest analysis
        const latestAnalysis = await Analysis.findOne()
            .sort({ timestamp: -1 })
            .populate('snapshot_id');

        if (!latestAnalysis) {
            return NextResponse.json({ empty: true });
        }

        // Fetch recent history (last 10 snapshots)
        const history = await Snapshot.find()
            .sort({ timestamp: -1 })
            .limit(10)
            .lean();

        // Construct the response matching Frontend expectations
        const responseData = {
            latest: latestAnalysis.snapshot_id, // The populated snapshot
            analysis: latestAnalysis,           // The analysis itself
            history: history.reverse(),         // Chronological order for charts
            snapshot_id: latestAnalysis.snapshot_id // Keep for backward compatibility if needed
        };

        return NextResponse.json(responseData);
    } catch (error) {
        console.error('Dashboard API Error:', error);

        // Fallback for Demo Mode if DB fails
        console.log('⚠️ DB Connection Failed. Serving Mock Data for Demo.');
        return NextResponse.json({
            latest: {
                _id: 'mock_snapshot_id',
                timestamp: new Date().toISOString(),
                beds_free: 15,
                beds_total: 100,
                oxygen_cylinders: 45,
                ventilators: 8,
                doctors_on_shift: 12,
                nurses_on_shift: 24,
                incoming_emergencies: 5,
                aqi: 120,
                festival: false
            },
            analysis: {
                risk_level: 'low',
                predicted_additional_patients_6h: 12,
                recommended_actions: ['Monitor inflow', 'Standard staffing'],
                confidence_score: 0.95,
                reasoning: 'Mock data: System operating within normal parameters.'
            },
            history: [],
            snapshot_id: 'mock_snapshot_id'
        });
    }
}
