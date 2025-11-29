'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Filter, RefreshCw } from 'lucide-react';

export default function AlertsPage() {
    const [filter, setFilter] = useState('all');

    const alerts = [
        {
            timestamp: '2024-11-28 20:15:42',
            type: 'Surge Warning',
            trigger: 'Predicted Surge',
            recipients: 45,
            status: 'delivered',
        },
        {
            timestamp: '2024-11-28 18:30:12',
            type: 'Capacity Alert',
            trigger: 'Low Bed Count',
            recipients: 12,
            status: 'delivered',
        },
        {
            timestamp: '2024-11-28 16:45:08',
            type: 'Staff Notification',
            trigger: 'Manual Alert',
            recipients: 28,
            status: 'delivered',
        },
        {
            timestamp: '2024-11-28 14:22:55',
            type: 'Mass Casualty',
            trigger: 'Manual Activation',
            recipients: 89,
            status: 'delivered',
        },
        {
            timestamp: '2024-11-28 12:10:30',
            type: 'AQI Alert',
            trigger: 'Air Quality Spike',
            recipients: 15,
            status: 'failed',
        },
        {
            timestamp: '2024-11-28 09:05:17',
            type: 'Hospital Network',
            trigger: 'Capacity Sharing',
            recipients: 5,
            status: 'delivered',
        },
        {
            timestamp: '2024-11-27 22:50:42',
            type: 'Surge Warning',
            trigger: 'Predicted Surge',
            recipients: 45,
            status: 'pending',
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'delivered':
                return <span className="badge badge-success">Delivered</span>;
            case 'failed':
                return <span className="badge badge-danger">Failed</span>;
            case 'pending':
                return <span className="badge badge-warning">Pending</span>;
            default:
                return <span className="badge badge-gray">Unknown</span>;
        }
    };

    const filteredAlerts = filter === 'all'
        ? alerts
        : alerts.filter(a => a.status === filter);

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />

            <main
                style={{
                    flex: 1,
                    padding: 'var(--space-8)',
                    background: 'var(--bg-primary)',
                    overflow: 'auto',
                }}
            >
                {/* Header */}
                <div style={{ marginBottom: 'var(--space-8)' }}>
                    <h1 style={{ marginBottom: 'var(--space-2)' }}>Alerts History</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Track all sent notifications and alerts
                    </p>
                </div>

                {/* Filters and Actions */}
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-6)' }}>
                    <div className="flex items-center gap-3">
                        <Filter size={20} color="var(--text-secondary)" />
                        <select
                            className="input"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            style={{ width: 'auto', minWidth: '200px' }}
                        >
                            <option value="all">All Alerts</option>
                            <option value="delivered">Delivered</option>
                            <option value="failed">Failed</option>
                            <option value="pending">Pending</option>
                        </select>
                    </div>

                    <Button variant="secondary">
                        <RefreshCw size={18} />
                        Refresh
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-4" style={{ marginBottom: 'var(--space-6)' }}>
                    <Card>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-400)', lineHeight: 1 }}>
                                {alerts.length}
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                                Total Alerts
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success-400)', lineHeight: 1 }}>
                                {alerts.filter(a => a.status === 'delivered').length}
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                                Delivered
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--danger-400)', lineHeight: 1 }}>
                                {alerts.filter(a => a.status === 'failed').length}
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                                Failed
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--warning-400)', lineHeight: 1 }}>
                                {alerts.filter(a => a.status === 'pending').length}
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                                Pending
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Alerts Table */}
                <Card elevated>
                    <div style={{ overflow: 'auto' }}>
                        <table
                            style={{
                                width: '100%',
                                borderCollapse: 'collapse',
                                fontSize: '1rem',
                            }}
                        >
                            <thead>
                                <tr
                                    style={{
                                        background: 'var(--bg-elevated)',
                                        borderBottom: '2px solid var(--border-default)',
                                    }}
                                >
                                    <th style={{ padding: 'var(--space-4)', textAlign: 'left', fontWeight: 700 }}>
                                        Timestamp
                                    </th>
                                    <th style={{ padding: 'var(--space-4)', textAlign: 'left', fontWeight: 700 }}>
                                        Alert Type
                                    </th>
                                    <th style={{ padding: 'var(--space-4)', textAlign: 'left', fontWeight: 700 }}>
                                        Trigger
                                    </th>
                                    <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                                        Recipients
                                    </th>
                                    <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                                        Status
                                    </th>
                                    <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredAlerts.map((alert, index) => (
                                    <tr
                                        key={index}
                                        style={{
                                            borderBottom: '1px solid var(--border-subtle)',
                                            transition: 'background var(--transition-fast)',
                                        }}
                                        className="table-row"
                                    >
                                        <td style={{ padding: 'var(--space-4)', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                                            {alert.timestamp}
                                        </td>
                                        <td style={{ padding: 'var(--space-4)', fontWeight: 600 }}>
                                            {alert.type}
                                        </td>
                                        <td style={{ padding: 'var(--space-4)', color: 'var(--text-secondary)' }}>
                                            {alert.trigger}
                                        </td>
                                        <td style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                                            {alert.recipients}
                                        </td>
                                        <td style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                                            {getStatusBadge(alert.status)}
                                        </td>
                                        <td style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                                            {alert.status === 'failed' && (
                                                <Button variant="danger" size="sm">
                                                    Retry
                                                </Button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <style jsx>{`
            .table-row:hover {
              background: var(--bg-tertiary);
            }
          `}</style>
                </Card>
            </main>
        </div>
    );
}
