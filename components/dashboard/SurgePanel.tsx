'use client';

import React, { useState } from 'react';
import Card from '../ui/Card';
import { TrendingUp, Clock } from 'lucide-react';

interface SurgePanelProps {
    predictions: {
        oneHour: number;
        sixHour: number;
        twentyFourHour: number;
    };
    confidence: number;
    triggers: Array<{ name: string; severity: 'low' | 'medium' | 'high' }>;
    riskLevel: 'low' | 'medium' | 'high';
}

export default function SurgePanel({ predictions, confidence, triggers, riskLevel }: SurgePanelProps) {
    const [activeTab, setActiveTab] = useState<'1hr' | '6hr' | '24hr'>('1hr');

    const getPrediction = () => {
        switch (activeTab) {
            case '1hr': return predictions.oneHour;
            case '6hr': return predictions.sixHour;
            case '24hr': return predictions.twentyFourHour;
        }
    };

    const getRiskBanner = () => {
        switch (riskLevel) {
            case 'low':
                return <div className="banner banner-success">LOW RISK - Capacity Normal</div>;
            case 'medium':
                return <div className="banner banner-warning">MEDIUM RISK - Monitor Closely</div>;
            case 'high':
                return <div className="banner banner-danger">HIGH RISK - Prepare for Surge</div>;
        }
    };

    return (
        <Card elevated>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-6)' }}>
                <TrendingUp size={28} color="var(--primary-400)" />
                <h3 style={{ margin: 0 }}>Surge Prediction</h3>
            </div>

            {/* Time Tabs */}
            <div className="flex gap-2" style={{ marginBottom: 'var(--space-6)' }}>
                {[
                    { key: '1hr', label: 'Next 1 Hour' },
                    { key: '6hr', label: 'Next 6 Hours' },
                    { key: '24hr', label: 'Next 24 Hours' },
                ].map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key as any)}
                        className={activeTab === tab.key ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Risk Banner */}
            {getRiskBanner()}

            {/* Prediction Display */}
            <div
                style={{
                    marginTop: 'var(--space-6)',
                    marginBottom: 'var(--space-6)',
                    textAlign: 'center',
                }}
            >
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
                    Predicted Incoming Emergencies
                </div>
                <div
                    style={{
                        fontSize: '4rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-display)',
                        color: 'var(--primary-400)',
                        lineHeight: 1,
                    }}
                >
                    {getPrediction()}
                </div>
            </div>

            {/* Confidence Score */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
                <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Confidence Score</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary-400)' }}>
                        {confidence}%
                    </span>
                </div>
                <div
                    style={{
                        width: '100%',
                        height: '8px',
                        background: 'var(--bg-tertiary)',
                        borderRadius: 'var(--radius-full)',
                        overflow: 'hidden',
                    }}
                >
                    <div
                        style={{
                            width: `${confidence}%`,
                            height: '100%',
                            background: 'linear-gradient(90deg, var(--primary-600), var(--primary-400))',
                            borderRadius: 'var(--radius-full)',
                            transition: 'width 0.5s ease',
                        }}
                    />
                </div>
            </div>

            {/* Trigger Factors */}
            <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 'var(--space-3)' }}>
                    Trigger Factors
                </div>
                <div className="flex flex-wrap gap-2">
                    {triggers.map((trigger, index) => (
                        <span
                            key={index}
                            className={`badge ${trigger.severity === 'high'
                                    ? 'badge-danger'
                                    : trigger.severity === 'medium'
                                        ? 'badge-warning'
                                        : 'badge-success'
                                }`}
                        >
                            {trigger.name}
                        </span>
                    ))}
                </div>
            </div>
        </Card>
    );
}
