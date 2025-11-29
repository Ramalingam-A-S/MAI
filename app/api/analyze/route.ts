import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Snapshot from '@/models/Snapshot';
import Analysis from '@/models/Analysis';
import { SnapshotSchema } from '@/lib/validation';
import { analyzeSnapshot } from '@/lib/external/gemini';
import { runQuickCheck } from '@/lib/quickcheck';

export async function POST(request: Request) {
    try {
        // Try connecting to DB, but don't fail if it's not available (Demo Mode)
        try {
            await dbConnect();
        } catch (e) {
            console.warn('DB Connection Failed (Demo Mode):', e);
        }

        const body = await request.json();

        // 1. Validate Input
        const validation = SnapshotSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                { error: 'Validation Failed', details: validation.error.format() },
                { status: 400 }
            );
        }
        const data = validation.data;

        // 2. Save Snapshot (Optional)
        let snapshotId = 'mock_snapshot_id_' + Date.now();
        try {
            const snapshot = await Snapshot.create({
                ...data,
                timestamp: new Date(),
            });
            snapshotId = snapshot._id;
        } catch (dbError) {
            console.warn('DB Error (Snapshot):', dbError);
            // Continue without DB
        }

        // 3. Agentic Analysis (Gemini)
        let analysisData;
        let isFallback = false;
        let fallbackReason = '';

        // Prepare input for analysis
        const quickCheckInput = {
            beds_total: data.beds_total,
            beds_free: data.beds_free,
            oxygen_cylinders: data.oxygen_cylinders,
            ventilators: data.ventilators,
            doctors_on_shift: data.doctors_on_shift,
            nurses_on_shift: data.nurses_on_shift,
            incoming_emergencies: data.incoming_emergencies,
            aqi: data.aqi,
            festival: data.festival,
        };

        // Try Gemini
        let aiResult;
        try {
            aiResult = await analyzeSnapshot(quickCheckInput);
        } catch (err) {
            console.error('Gemini Analysis Failed:', err);
            fallbackReason = 'AI Service Unavailable';
        }

        if (aiResult) {
            analysisData = aiResult;
        } else {
            // 4. Fallback to QuickCheck
            if (!fallbackReason) fallbackReason = 'AI returned empty result';
            console.log(`Using QuickCheck fallback. Reason: ${fallbackReason}`);

            isFallback = true;
            const qcResult = runQuickCheck(quickCheckInput);

            analysisData = {
                risk_level: qcResult.risk,
                predicted_additional_patients_6h: qcResult.predicted_additional_patients_6h,
                recommended_actions: [qcResult.recommended_quick_action, 'Check standard protocols.'],
                alert_message: qcResult.risk === 'critical' ? 'CRITICAL CAPACITY ALERT' : undefined,
                confidence_score: qcResult.confidence,
                reasoning: `[FALLBACK: ${fallbackReason}] Deterministic calculation. Score: ${qcResult.trigger_score}, Capacity: ${(qcResult.capacity_ratio * 100).toFixed(1)}%`,
            };
        }

        // 5. Save Analysis (Optional)
        try {
            await Analysis.create({
                snapshot_id: snapshotId,
                ...analysisData,
                is_fallback: isFallback,
            });
        } catch (dbError) {
            console.warn('DB Error (Analysis):', dbError);
        }

        // Phase D: Agentic Execution
        if (analysisData.agent_plan) {
            // We need to dynamically import to avoid circular deps if any, or just standard import
            const { ActionExecutor } = await import('@/lib/agent/ActionExecutor');
            // Fire and forget execution (don't block response)
            ActionExecutor.processPlan(analysisData.agent_plan, snapshotId.toString()).catch(err =>
                console.error('Background execution failed:', err)
            );
        }

        return NextResponse.json(analysisData);

    } catch (error) {
        console.error('Analyze API Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error', details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}
