import { ActionExecutor } from '../lib/agent/ActionExecutor';

// Mock AgentPlan
const mockPlan = {
    analysis: {
        risk_level: 'critical',
        reasoning: 'Test reasoning',
        confidence: 0.95
    },
    simulated_outcomes: ['Outcome 1'],
    steps: [
        {
            id: 'step_1',
            action_type: 'send_alert',
            detail: 'Send SMS to Admin',
            priority: 'critical',
            confidence: 0.98,
            requires_approval: true
        },
        {
            id: 'step_2',
            action_type: 'log_info',
            detail: 'Log system status',
            priority: 'low',
            confidence: 0.99,
            requires_approval: false
        }
    ]
};

// Mock AuditLog.create
const mockCreate = jest.fn();
jest.mock('../models/AuditLog', () => ({
    create: mockCreate
}));

async function testExecutor() {
    console.log('Testing ActionExecutor Logic...');

    // We need to mock the static logAction method or the model it uses
    // Since we can't easily mock imports in this simple script without jest setup,
    // we will override the logAction method dynamically for this test.

    const originalLog = ActionExecutor.logAction;
    const logs = [];

    ActionExecutor.logAction = async (snapshotId, step, status) => {
        console.log(`[MockLog] Step: ${step.id}, Status: ${status}`);
        logs.push({ stepId: step.id, status });
    };

    await ActionExecutor.processPlan(mockPlan, 'snap_123');

    // Verify Step 1 (Requires Approval -> Queued)
    const step1 = logs.find(l => l.stepId === 'step_1');
    if (step1 && step1.status === 'queued') {
        console.log('PASS: Step 1 correctly queued for approval.');
    } else {
        console.error('FAIL: Step 1 should be queued.', step1);
    }

    // Verify Step 2 (No Approval -> Executed)
    const step2 = logs.find(l => l.stepId === 'step_2');
    if (step2 && step2.status === 'executed') {
        console.log('PASS: Step 2 correctly executed automatically.');
    } else {
        console.error('FAIL: Step 2 should be executed.', step2);
    }

    // Restore
    ActionExecutor.logAction = originalLog;
}

testExecutor();
