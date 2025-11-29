import { AgentPlan, AgentStep } from '../external/gemini';
import AuditLog from '@/models/AuditLog';

export class ActionExecutor {

    static async processPlan(plan: AgentPlan, snapshotId: string) {
        console.log('Processing Agent Plan:', plan.analysis.risk_level);

        for (const step of plan.steps) {
            await this.evaluateStep(step, snapshotId);
        }
    }

    private static async evaluateStep(step: AgentStep, snapshotId: string) {
        // 1. Check if approval is required
        if (step.requires_approval) {
            console.log(`Step ${step.id} requires approval. Queuing...`);
            await this.logAction(snapshotId, step, 'queued');
            return;
        }

        // 2. If not, execute automatically (Simulation)
        try {
            console.log(`Executing step ${step.id}: ${step.detail}`);
            // In a real system, we would call specific services here based on action_type
            // e.g., if (step.action_type === 'send_alert') await AlertService.send(...)

            await this.logAction(snapshotId, step, 'executed');
        } catch (error) {
            console.error(`Failed to execute step ${step.id}`, error);
            await this.logAction(snapshotId, step, 'failed');
        }
    }

    static async logAction(snapshotId: string, step: AgentStep, status: 'executed' | 'queued' | 'rejected' | 'failed') {
        try {
            // Ensure AuditLog model is loaded (might need dbConnect in route)
            await AuditLog.create({
                snapshot_id: snapshotId,
                action_type: step.action_type,
                detail: step.detail,
                priority: step.priority,
                status: status,
                timestamp: new Date(),
                metadata: {
                    step_id: step.id,
                    confidence: step.confidence
                }
            });
        } catch (e) {
            console.error('Failed to write audit log', e);
        }
    }
}
