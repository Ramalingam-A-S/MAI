import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Snapshot from '@/models/Snapshot';
import Analysis from '@/models/Analysis';
import { analyzeSnapshot } from '@/lib/external/gemini';
import { runQuickCheck } from '@/lib/quickcheck';

// This endpoint is designed to be called by a cron job (e.g., Vercel Cron, GitHub Actions, or internal scheduler)
export async function GET(request: Request) {
    try {
        await dbConnect();

        // 1. Find unanalyzed snapshots created > 1 minute ago
        // We add a delay to ensure we don't pick up snapshots that are currently being processed by the user manually
        const oneMinuteAgo = new Date(Date.now() - 60 * 1000);

        const snapshots = await Snapshot.find({
            analyzed: { $ne: true },
            timestamp: { $lt: oneMinuteAgo }
        }).limit(5); // Process max 5 at a time to avoid timeouts

        if (snapshots.length === 0) {
            return NextResponse.json({ message: 'No pending snapshots found.' });
        }

        const results = [];

        for (const snapshot of snapshots) {
            console.log(`Processing background analysis for snapshot: ${snapshot._id}`);

            // Prepare input
            const quickCheckInput = {
                beds_total: snapshot.beds_total,
                beds_free: snapshot.beds_free,
                oxygen_cylinders: snapshot.oxygen_cylinders,
                ventilators: snapshot.ventilators,
                doctors_on_shift: snapshot.doctors_on_shift,
                nurses_on_shift: snapshot.nurses_on_shift,
                incoming_emergencies: snapshot.incoming_emergencies,
                aqi: snapshot.aqi,
                festival: snapshot.festival,
            };

            let analysisData;
            let isFallback = false;
            let fallbackReason = '';

            // Try Gemini
            try {
                analysisData = await analyzeSnapshot(quickCheckInput);
            } catch (err) {
                console.error(`Gemini failed for snapshot ${snapshot._id}:`, err);
                fallbackReason = 'AI Service Unavailable (Background)';
            }

            // Fallback
            if (!analysisData) {
                isFallback = true;
                const qcResult = runQuickCheck(quickCheckInput);
                analysisData = {
                    risk_level: qcResult.risk,
                    predicted_additional_patients_6h: qcResult.predicted_additional_patients_6h,
                    recommended_actions: [qcResult.recommended_quick_action, 'Check standard protocols.'],
                    alert_message: qcResult.risk === 'critical' ? 'CRITICAL CAPACITY ALERT' : undefined,
                    confidence_score: qcResult.confidence,
                    reasoning: `[FALLBACK: ${fallbackReason}] Background Job. Score: ${qcResult.trigger_score}`,
                };
            }

            // Save Analysis
            const analysis = await Analysis.create({
                snapshot_id: snapshot._id,
                ...analysisData,
                is_fallback: isFallback,
            });

            // Trigger Agent if High/Critical
            if (analysisData.risk_level === 'high' || analysisData.risk_level === 'critical') {
                if (analysisData.agent_plan) {
                    const { ActionExecutor } = await import('@/lib/agent/ActionExecutor');
                    // We await here since this is a background job and we want to ensure it completes
                    await ActionExecutor.processPlan(analysisData.agent_plan, snapshot._id.toString());
                }
            }

            // Mark as analyzed
            snapshot.analyzed = true;
            await snapshot.save();

            results.push({
                snapshot_id: snapshot._id,
                risk: analysisData.risk_level,
                is_fallback: isFallback
            });
        }

        return NextResponse.json({
            success: true,
            processed: results.length,
            results
        });

    } catch (error) {
        console.error('Cron Job Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error', details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}
