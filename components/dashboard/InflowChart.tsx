'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from 'recharts';
import Card from '../ui/Card';
import { Activity } from 'lucide-react';

interface InflowData {
    time: string;
    count: number;
    severity: 'low' | 'medium' | 'high';
}

interface InflowChartProps {
    data: InflowData[];
}

export default function InflowChart({ data }: InflowChartProps) {
    const getBarColor = (severity: string) => {
        switch (severity) {
            case 'high': return 'hsl(0, 86%, 59%)';
            case 'medium': return 'hsl(38, 92%, 50%)';
            case 'low': return 'hsl(152, 69%, 41%)';
            default: return 'hsl(217, 91%, 60%)';
        }
    };

    return (
        <Card elevated>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-6)' }}>
                <Activity size={24} color="var(--primary-400)" />
                <h3 style={{ margin: 0 }}>Live Emergency Inflow</h3>
            </div>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
                    <XAxis
                        dataKey="time"
                        stroke="var(--text-tertiary)"
                        style={{ fontSize: '0.75rem' }}
                    />
                    <YAxis
                        stroke="var(--text-tertiary)"
                        style={{ fontSize: '0.75rem' }}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--bg-elevated)',
                            border: '1px solid var(--border-default)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--text-primary)',
                        }}
                    />
                    <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getBarColor(entry.severity)} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>

            <div className="flex items-center justify-center gap-6" style={{ marginTop: 'var(--space-4)' }}>
                <div className="flex items-center gap-2">
                    <div style={{ width: '12px', height: '12px', background: getBarColor('low'), borderRadius: '2px' }} />
                    <span style={{ fontSize: '0.875rem' }}>Low</span>
                </div>
                <div className="flex items-center gap-2">
                    <div style={{ width: '12px', height: '12px', background: getBarColor('medium'), borderRadius: '2px' }} />
                    <span style={{ fontSize: '0.875rem' }}>Medium</span>
                </div>
                <div className="flex items-center gap-2">
                    <div style={{ width: '12px', height: '12px', background: getBarColor('high'), borderRadius: '2px' }} />
                    <span style={{ fontSize: '0.875rem' }}>High</span>
                </div>
            </div>
        </Card>
    );
}
