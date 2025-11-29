'use client';

import React, { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { CheckCircle, XCircle, AlertTriangle, Clock } from 'lucide-react';

interface AuditLogEntry {
    _id: string;
    action_type: string;
    detail: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'executed' | 'queued' | 'rejected' | 'failed';
    timestamp: string;
    metadata?: any;
}

export default function AdminConsole() {
    const [logs, setLogs] = useState<AuditLogEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchLogs = async () => {
        try {
            const res = await fetch('/api/admin/logs');
            if (res.ok) {
                const data = await res.json();
                setLogs(data);
            }
        } catch (error) {
            console.error('Failed to fetch logs', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
        const interval = setInterval(fetchLogs, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, []);

    const handleAction = async (id: string, action: 'approve' | 'reject') => {
        try {
            await fetch(`/api/admin/actions/${id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action }),
            });
            fetchLogs(); // Refresh immediately
        } catch (error) {
            console.error('Action failed', error);
        }
    };

    const pendingActions = logs.filter(l => l.status === 'queued');
    const historyLogs = logs.filter(l => l.status !== 'queued');

    if (isLoading) return <div className="p-8 text-center">Loading Admin Console...</div>;

    return (
        <div className="flex flex-col gap-8">
            {/* Pending Actions Queue */}
            <section>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <AlertTriangle className="text-warning-500" />
                    Action Queue ({pendingActions.length})
                </h2>

                {pendingActions.length === 0 ? (
                    <Card>
                        <div className="text-center text-gray-500 py-8">
                            No pending actions requiring approval.
                        </div>
                    </Card>
                ) : (
                    <div className="grid gap-4">
                        {pendingActions.map(log => (
                            <Card key={log._id} elevated className="border-l-4 border-warning-500">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`badge badge-${log.priority === 'critical' ? 'danger' : 'warning'}`}>
                                                {log.priority.toUpperCase()} PRIORITY
                                            </span>
                                            <span className="text-sm text-gray-400">
                                                {new Date(log.timestamp).toLocaleTimeString()}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-semibold mb-1">{log.action_type}</h3>
                                        <p className="text-gray-300 mb-2">{log.detail}</p>
                                        {log.metadata?.confidence && (
                                            <p className="text-sm text-gray-500">
                                                AI Confidence: {(log.metadata.confidence * 100).toFixed(1)}%
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="danger" onClick={() => handleAction(log._id, 'reject')}>
                                            <XCircle size={18} /> Reject
                                        </Button>
                                        <Button variant="success" onClick={() => handleAction(log._id, 'approve')}>
                                            <CheckCircle size={18} /> Approve
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </section>

            {/* Audit History */}
            <section>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="text-gray-400" />
                    Decision History
                </h2>
                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-700 text-gray-400 text-sm">
                                    <th className="p-3">Time</th>
                                    <th className="p-3">Action</th>
                                    <th className="p-3">Detail</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {historyLogs.map(log => (
                                    <tr key={log._id} className="border-b border-gray-800 hover:bg-gray-800/50">
                                        <td className="p-3 text-sm text-gray-400">
                                            {new Date(log.timestamp).toLocaleTimeString()}
                                        </td>
                                        <td className="p-3 font-medium">{log.action_type}</td>
                                        <td className="p-3 text-gray-300">{log.detail}</td>
                                        <td className="p-3">
                                            <span className={`badge badge-${log.status === 'executed' ? 'success' :
                                                    log.status === 'rejected' ? 'danger' : 'secondary'
                                                }`}>
                                                {log.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </section>
        </div>
    );
}
