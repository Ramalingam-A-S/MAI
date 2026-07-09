import React from 'react';
import { LucideIcon } from 'lucide-react';
import Card from '../ui/Card';

interface StatusCardProps {
    icon: LucideIcon;
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: {
        value: string;
        isPositive: boolean;
    };
    variant?: 'default' | 'success' | 'warning' | 'danger';
}

export default function StatusCard({ icon: Icon, title, value, subtitle, trend, variant = 'default' }: StatusCardProps) {
    const getVariantColor = () => {
        switch (variant) {
            case 'success': return 'var(--success-400)';
            case 'warning': return 'var(--warning-400)';
            case 'danger': return 'var(--danger-400)';
            default: return 'var(--primary-400)';
        }
    };

    return (
        <Card>
            <div className="flex items-center gap-4">
                <div
                    style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: 'var(--radius-lg)',
                        background: `color-mix(in srgb, ${getVariantColor()}, transparent 85%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 15px color-mix(in srgb, ${getVariantColor()}, transparent 80%)`,
                        border: `1px solid color-mix(in srgb, ${getVariantColor()}, transparent 80%)`,
                    }}
                >
                    <Icon size={28} color={getVariantColor()} />
                </div>

                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-1)' }}>
                        {title}
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-display)', lineHeight: 1 }}>
                        {value}
                    </div>
                    {subtitle && (
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', marginTop: 'var(--space-1)' }}>
                            {subtitle}
                        </div>
                    )}
                    {trend && (
                        <div
                            style={{
                                fontSize: '0.875rem',
                                color: trend.isPositive ? 'var(--success-400)' : 'var(--danger-400)',
                                marginTop: 'var(--space-1)',
                                fontWeight: 600,
                            }}
                        >
                            {trend.isPositive ? '↑' : '↓'} {trend.value}
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
}
