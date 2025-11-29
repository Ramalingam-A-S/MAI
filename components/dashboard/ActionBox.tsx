'use client';

import React, { useState } from 'react';
import Card from '../ui/Card';
import { CheckCircle2, Circle, RefreshCw } from 'lucide-react';

interface Action {
    id: string;
    text: string;
    priority: 'high' | 'medium' | 'low';
    completed: boolean;
}

interface ActionBoxProps {
    actions: Action[];
    onToggleAction?: (id: string) => void;
    onRefresh?: () => void;
}

export default function ActionBox({ actions: initialActions, onToggleAction, onRefresh }: ActionBoxProps) {
    const [actions, setActions] = useState(initialActions);

    const handleToggle = (id: string) => {
        setActions((prev) =>
            prev.map((action) =>
                action.id === id ? { ...action, completed: !action.completed } : action
            )
        );
        onToggleAction?.(id);
    };

    const getPriorityBadge = (priority: string) => {
        switch (priority) {
            case 'high':
                return <span className="badge badge-danger">High Priority</span>;
            case 'medium':
                return <span className="badge badge-warning">Medium Priority</span>;
            case 'low':
                return <span className="badge badge-success">Low Priority</span>;
        }
    };

    return (
        <Card elevated>
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-6)' }}>
                <h3 style={{ margin: 0 }}>AI Action Plan</h3>
                <button
                    onClick={onRefresh}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: 'var(--space-2)' }}
                >
                    <RefreshCw size={16} />
                </button>
            </div>

            <div className="flex flex-col gap-4">
                {actions.map((action, index) => (
                    <div
                        key={action.id}
                        style={{
                            display: 'flex',
                            gap: 'var(--space-3)',
                            padding: 'var(--space-4)',
                            background: 'var(--bg-tertiary)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--border-subtle)',
                            transition: 'all var(--transition-base)',
                        }}
                        className="action-item"
                    >
                        <button
                            onClick={() => handleToggle(action.id)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                padding: 0,
                                display: 'flex',
                                alignItems: 'flex-start',
                                marginTop: '2px',
                            }}
                        >
                            {action.completed ? (
                                <CheckCircle2 size={24} color="var(--success-400)" />
                            ) : (
                                <Circle size={24} color="var(--text-tertiary)" />
                            )}
                        </button>

                        <div style={{ flex: 1 }}>
                            <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontWeight: 700, color: 'var(--text-tertiary)' }}>
                                    {index + 1}.
                                </span>
                                {getPriorityBadge(action.priority)}
                            </div>
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: '1rem',
                                    textDecoration: action.completed ? 'line-through' : 'none',
                                    opacity: action.completed ? 0.6 : 1,
                                }}
                            >
                                {action.text}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .action-item:hover {
          border-color: var(--border-default);
          background: var(--bg-elevated);
        }
      `}</style>
        </Card>
    );
}
