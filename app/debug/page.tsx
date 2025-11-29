'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

// Mock Data Scenarios
const MOCK_SCENARIOS = {
    LOW: {
        hospital_id: 'hosp_001',
        beds_total: 100,
        beds_free: 80,
        oxygen_cylinders: 100,
        ventilators: 20,
        doctors_on_shift: 10,
        nurses_on_shift: 20,
        incoming_emergencies: 2,
        aqi: 50,
        festival: false,
        news_summary: 'Normal city operations.',
    },
    HIGH: {
        hospital_id: 'hosp_001',
        beds_total: 100,
        beds_free: 15,
        oxygen_cylinders: 20,
        ventilators: 5,
        doctors_on_shift: 5,
        nurses_on_shift: 10,
        incoming_emergencies: 15,
        aqi: 250,
        festival: false,
        news_summary: 'High traffic reported on highways.',
    },
    CRITICAL: {
        hospital_id: 'hosp_001',
        beds_total: 100,
        beds_free: 2,
        oxygen_cylinders: 5,
        ventilators: 0,
        doctors_on_shift: 2,
        nurses_on_shift: 5,
        incoming_emergencies: 20,
        aqi: 350,
        festival: true,
        news_summary: 'Major festival gathering and severe pollution warning.',
    },
};

export default function DebugPage() {
    const [inputJson, setInputJson] = useState(JSON.stringify(MOCK_SCENARIOS.LOW, null, 2));
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<'quickcheck' | 'analyze' | null>(null);

    const loadScenario = (scenario: keyof typeof MOCK_SCENARIOS) => {
        setInputJson(JSON.stringify(MOCK_SCENARIOS[scenario], null, 2));
        setResult(null);
    };

    const handleAnalyze = async (endpoint: 'quickcheck' | 'analyze') => {
        setLoading(true);
        setMode(endpoint);
        setResult(null);
        try {
            const res = await fetch(`/api/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: inputJson,
            });
            const data = await res.json();
            setResult(data);
        } catch (error) {
            console.error(error);
            setResult({ error: 'Failed to fetch' });
        } finally {
            setLoading(false);
        }
    };

    // Helper to get risk color
    const getRiskColor = (risk: string) => {
        switch (risk?.toLowerCase()) {
            case 'critical': return 'var(--danger-500)';
            case 'high': return 'var(--danger-400)';
            case 'medium': return 'var(--warning-400)';
            case 'low': return 'var(--success-400)';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <div style={{ padding: 'var(--space-8)', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: 'var(--space-6)' }}>Backend Debugger</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)' }}>

                {/* Left Column: Input */}
                <div>
                    <Card>
                        <h3 style={{ marginBottom: 'var(--space-4)' }}>1. Input Snapshot</h3>
                        <div style={{ marginBottom: 'var(--space-4)' }}>
                            <p style={{ marginBottom: 'var(--space-2)', color: 'var(--text-secondary)' }}>Load Mock Scenario:</p>
                            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                                <Button size="sm" variant="secondary" onClick={() => loadScenario('LOW')}>Low Risk</Button>
                                <Button size="sm" variant="secondary" onClick={() => loadScenario('HIGH')}>High Risk</Button>
                                <Button size="sm" variant="secondary" onClick={() => loadScenario('CRITICAL')}>Critical</Button>
                            </div>
                        </div>

                        <textarea
                            value={inputJson}
                            onChange={(e) => setInputJson(e.target.value)}
                            style={{
                                width: '100%',
                                height: '400px',
                                fontFamily: 'monospace',
                                padding: 'var(--space-4)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-default)',
                                background: 'var(--bg-tertiary)',
                                color: 'var(--text-primary)',
                                resize: 'vertical',
                            }}
                        />

                        <div style={{ marginTop: 'var(--space-4)', display: 'flex', gap: 'var(--space-4)' }}>
                            <Button
                                variant="primary"
                                onClick={() => handleAnalyze('quickcheck')}
                                isLoading={loading && mode === 'quickcheck'}
                            >
                                Run QuickCheck (Deterministic)
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => handleAnalyze('analyze')}
                                isLoading={loading && mode === 'analyze'}
                            >
                                Run Agentic Analyze (LLM)
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Right Column: Results */}
                <div>
                    <Card>
                        <h3 style={{ marginBottom: 'var(--space-4)' }}>2. Analysis Result</h3>
                        {result ? (
                            <div style={{ animation: 'fadeIn 0.3s ease' }}>
                                {/* Visual Summary Card */}
                                <div
                                    style={{
                                        padding: 'var(--space-4)',
                                        background: 'var(--bg-tertiary)',
                                        borderRadius: 'var(--radius-md)',
                                        marginBottom: 'var(--space-4)',
                                        borderLeft: `4px solid ${getRiskColor(result.risk || result.result?.risk_level)}`
                                    }}
                                >
                                    <h2 style={{ color: getRiskColor(result.risk || result.result?.risk_level), marginBottom: 'var(--space-2)' }}>
                                        {(result.risk || result.result?.risk_level || 'UNKNOWN').toUpperCase()} RISK
                                    </h2>

                                    {/* QuickCheck Specifics */}
                                    {result.trigger_score !== undefined && (
                                        <p><strong>Trigger Score:</strong> {result.trigger_score}/100</p>
                                    )}

                                    {/* Agentic Specifics */}
                                    {result.result?.confidence_score !== undefined && (
                                        <p><strong>Confidence:</strong> {(result.result.confidence_score * 100).toFixed(0)}%</p>
                                    )}

                                    {result.is_fallback && (
                                        <span style={{
                                            display: 'inline-block',
                                            padding: '2px 6px',
                                            background: 'var(--warning-900)',
                                            color: 'var(--warning-100)',
                                            borderRadius: '4px',
                                            fontSize: '0.75rem',
                                            marginTop: 'var(--space-2)'
                                        }}>
                                            ⚠️ Fallback Mode
                                        </span>
                                    )}
                                </div>

                                {/* Actions */}
                                {(result.recommended_quick_action || result.result?.recommended_actions) && (
                                    <div style={{ marginBottom: 'var(--space-4)' }}>
                                        <h4 style={{ marginBottom: 'var(--space-2)' }}>Recommended Actions:</h4>
                                        <ul style={{ paddingLeft: 'var(--space-4)' }}>
                                            {result.recommended_quick_action && <li>{result.recommended_quick_action}</li>}
                                            {result.result?.recommended_actions?.map((action: string, i: number) => (
                                                <li key={i}>{action}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Raw JSON */}
                                <div style={{ position: 'relative' }}>
                                    <h4 style={{ marginBottom: 'var(--space-2)' }}>Raw Response:</h4>
                                    <pre
                                        style={{
                                            background: '#1e1e1e',
                                            padding: 'var(--space-4)',
                                            borderRadius: 'var(--radius-md)',
                                            overflow: 'auto',
                                            fontSize: '0.875rem',
                                            maxHeight: '400px'
                                        }}
                                    >
                                        {JSON.stringify(result, null, 2)}
                                    </pre>
                                </div>
                            </div>
                        ) : (
                            <div style={{
                                height: '300px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--text-tertiary)',
                                fontStyle: 'italic'
                            }}>
                                Run an analysis to see results here...
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
}
