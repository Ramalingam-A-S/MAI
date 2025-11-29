import React from 'react';
import Card from '../ui/Card';
import { LucideIcon } from 'lucide-react';

interface EventCardProps {
    icon: LucideIcon;
    title: string;
    severity: 'low' | 'medium' | 'high';
    source: string;
    timestamp: string;
    description?: string;
}

export default function EventCard({ icon: Icon, title, severity, source, timestamp, description }: EventCardProps) {
    const getSeverityColor = () => {
        switch (severity) {
            case 'high': return 'var(--danger-400)';
            case 'medium': return 'var(--warning-400)';
            case 'low': return 'var(--success-400)';
        }
    };

    const getSeverityBadge = () => {
        switch (severity) {
            case 'high': return <span className="badge badge-danger">High</span>;
            case 'medium': return <span className="badge badge-warning">Medium</span>;
            case 'low': return <span className="badge badge-success">Low</span>;
        }
    };

    return (
        <Card>
            <div className="flex items-start gap-3">
                <div
                    style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-lg)',
                        background: `${getSeverityColor()}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                    }}
                >
                    <Icon size={24} color={getSeverityColor()} />
                </div>

                <div style={{ flex: 1 }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                        <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{title}</h4>
                        {getSeverityBadge()}
                    </div>

                    {description && (
                        <p style={{ margin: '0 0 var(--space-2) 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            {description}
                        </p>
                    )}

                    <div className="flex items-center gap-4" style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        <span>Source: {source}</span>
                        <span>•</span>
                        <span>{timestamp}</span>
                    </div>
                </div>
            </div>
        </Card>
    );
}
