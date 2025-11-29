'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { AlertTriangle, Users, MessageSquare, Building2, CheckCircle2, Circle, Clock } from 'lucide-react';

export default function MassCasualtyPage() {
    const [isActivated, setIsActivated] = useState(true);
    const [checklist, setChecklist] = useState([
        { id: '1', text: 'Alert ICU', completed: true },
        { id: '2', text: 'Alert ER', completed: true },
        { id: '3', text: 'Mobilize extra staff', completed: false },
        { id: '4', text: 'Redirect minor injuries to PHC', completed: false },
        { id: '5', text: 'Notify nearby hospitals', completed: false },
    ]);

    const toggleChecklistItem = (id: string) => {
        setChecklist(prev =>
            prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item)
        );
    };

    const alertActions = [
        {
            title: 'Send SMS to All Doctors',
            description: 'Notify all doctors in the system',
            icon: MessageSquare,
            action: 'sms-doctors',
        },
        {
            title: 'Notify Government Officers',
            description: 'Alert health department officials',
            icon: Building2,
            action: 'notify-govt',
        },
        {
            title: 'Alert Nearby Hospitals',
            description: 'Send capacity overflow warning',
            icon: Building2,
            action: 'alert-hospitals',
        },
    ];

    const handleAlert = (action: string) => {
        alert(`Alert sent: ${action}`);
    };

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
                {/* Activation Banner */}
                <div
                    className="banner banner-danger"
                    style={{
                        marginBottom: 'var(--space-8)',
                        fontSize: '1.5rem',
                        padding: 'var(--space-8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <div className="flex items-center gap-4">
                        <AlertTriangle size={40} />
                        <div>
                            <div style={{ fontWeight: 800 }}>MASS CASUALTY MODE ACTIVATED</div>
                            <div style={{ fontSize: '1rem', marginTop: 'var(--space-2)', opacity: 0.9 }}>
                                Emergency response protocol in effect
                            </div>
                        </div>
                    </div>
                    <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => setIsActivated(false)}
                    >
                        Deactivate
                    </Button>
                </div>

                {/* Auto-Refresh Timer */}
                <div style={{ marginBottom: 'var(--space-6)' }}>
                    <Card className="bg-elevated">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Clock size={24} color="var(--primary-400)" />
                                <span style={{ fontSize: '1rem', fontWeight: 600 }}>Auto-refresh in 30 seconds</span>
                            </div>
                            <div
                                style={{
                                    width: '200px',
                                    height: '8px',
                                    background: 'var(--bg-tertiary)',
                                    borderRadius: 'var(--radius-full)',
                                    overflow: 'hidden',
                                }}
                            >
                                <div
                                    style={{
                                        width: '60%',
                                        height: '100%',
                                        background: 'var(--primary-500)',
                                        borderRadius: 'var(--radius-full)',
                                        transition: 'width 1s linear',
                                    }}
                                />
                            </div>
                        </div>
                    </Card>

                    {/* Auto-Triage Summary */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h2 style={{ marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                <Users size={28} color="var(--danger-400)" />
                                Auto-Triage Summary
                            </h2>

                            <div className="grid grid-2" style={{ marginBottom: 'var(--space-6)' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
                                        Estimated Casualty Volume
                                    </div>
                                    <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--danger-400)', lineHeight: 1 }}>
                                        156
                                    </div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
                                        Time to Critical Overload
                                    </div>
                                    <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--warning-400)', lineHeight: 1 }}>
                                        2.5h
                                    </div>
                                </div>
                            </div>

                            {/* Severity Mix */}
                            <div>
                                <h4 style={{ marginBottom: 'var(--space-4)' }}>Expected Severity Mix</h4>
                                <div className="flex flex-col gap-3">
                                    <div>
                                        <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                                            <span style={{ fontWeight: 600, color: 'var(--danger-400)' }}>Critical (25%)</span>
                                            <span style={{ fontWeight: 700 }}>~39 patients</span>
                                        </div>
                                        <div
                                            style={{
                                                width: '100%',
                                                height: '12px',
                                                background: 'var(--bg-tertiary)',
                                                borderRadius: 'var(--radius-full)',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: '25%',
                                                    height: '100%',
                                                    background: 'var(--danger-500)',
                                                    borderRadius: 'var(--radius-full)',
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                                            <span style={{ fontWeight: 600, color: 'var(--warning-400)' }}>Serious (45%)</span>
                                            <span style={{ fontWeight: 700 }}>~70 patients</span>
                                        </div>
                                        <div
                                            style={{
                                                width: '100%',
                                                height: '12px',
                                                background: 'var(--bg-tertiary)',
                                                borderRadius: 'var(--radius-full)',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: '45%',
                                                    height: '100%',
                                                    background: 'var(--warning-500)',
                                                    borderRadius: 'var(--radius-full)',
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                                            <span style={{ fontWeight: 600, color: 'var(--success-400)' }}>Minor (30%)</span>
                                            <span style={{ fontWeight: 700 }}>~47 patients</span>
                                        </div>
                                        <div
                                            style={{
                                                width: '100%',
                                                height: '12px',
                                                background: 'var(--bg-tertiary)',
                                                borderRadius: 'var(--radius-full)',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: '30%',
                                                    height: '100%',
                                                    background: 'var(--success-500)',
                                                    borderRadius: 'var(--radius-full)',
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Resource Shortage Warning */}
                            <div
                                className="banner banner-danger"
                                style={{ marginTop: 'var(--space-6)', fontSize: '1rem' }}
                            >
                                ⚠️ Resource Shortage: Beds (deficit: 52), Oxygen (deficit: 23 cylinders)
                            </div>
                        </Card>
                    </div>

                    {/* Rapid Action Checklist */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h2 style={{ marginBottom: 'var(--space-6)' }}>Rapid Action Checklist</h2>

                            <div className="flex flex-col gap-3">
                                {checklist.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => toggleChecklistItem(item.id)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-4)',
                                            padding: 'var(--space-4)',
                                            background: 'var(--bg-tertiary)',
                                            border: `2px solid ${item.completed ? 'var(--success-600)' : 'var(--border-default)'}`,
                                            borderRadius: 'var(--radius-lg)',
                                            cursor: 'pointer',
                                            transition: 'all var(--transition-base)',
                                            textAlign: 'left',
                                        }}
                                        className="checklist-item"
                                    >
                                        {item.completed ? (
                                            <CheckCircle2 size={32} color="var(--success-400)" />
                                        ) : (
                                            <Circle size={32} color="var(--text-tertiary)" />
                                        )}
                                        <span
                                            style={{
                                                fontSize: '1.125rem',
                                                fontWeight: 600,
                                                textDecoration: item.completed ? 'line-through' : 'none',
                                                opacity: item.completed ? 0.7 : 1,
                                            }}
                                        >
                                            {item.text}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* Progress */}
                            <div style={{ marginTop: 'var(--space-6)' }}>
                                <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                                    <span style={{ fontWeight: 600 }}>Completion Progress</span>
                                    <span style={{ fontWeight: 700, color: 'var(--primary-400)' }}>
                                        {Math.round((checklist.filter(i => i.completed).length / checklist.length) * 100)}%
                                    </span>
                                </div>
                                <div
                                    style={{
                                        width: '100%',
                                        height: '12px',
                                        background: 'var(--bg-tertiary)',
                                        borderRadius: 'var(--radius-full)',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: `${(checklist.filter(i => i.completed).length / checklist.length) * 100}%`,
                                            height: '100%',
                                            background: 'linear-gradient(90deg, var(--success-600), var(--success-400))',
                                            borderRadius: 'var(--radius-full)',
                                            transition: 'width 0.3s ease',
                                        }}
                                    />
                                </div>
                            </div>

                            <style jsx>{`
            .checklist-item:hover {
              border-color: var(--primary-500);
              background: var(--bg-elevated);
              transform: translateX(4px);
            }
          `}</style>
                        </Card>
                    </div>

                    {/* One-Click Alert Buttons */}
                    <Card elevated>
                        <h2 style={{ marginBottom: 'var(--space-6)' }}>Emergency Alert Actions</h2>

                        <div className="grid grid-cols-3 gap-4">
                            {alertActions.map((alert) => {
                                const Icon = alert.icon;
                                return (
                                    <button
                                        key={alert.action}
                                        onClick={() => handleAlert(alert.action)}
                                        style={{
                                            padding: 'var(--space-6)',
                                            background: 'linear-gradient(135deg, var(--danger-900), var(--danger-800))',
                                            border: '2px solid var(--danger-600)',
                                            borderRadius: 'var(--radius-xl)',
                                            cursor: 'pointer',
                                            transition: 'all var(--transition-base)',
                                            textAlign: 'center',
                                        }}
                                        className="alert-button"
                                    >
                                        <div
                                            style={{
                                                width: '64px',
                                                height: '64px',
                                                margin: '0 auto var(--space-4)',
                                                borderRadius: '50%',
                                                background: 'var(--danger-500)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <Icon size={32} color="white" />
                                        </div>
                                        <div style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                                            {alert.title}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                            {alert.description}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <style jsx>{`
            .alert-button:hover {
              transform: translateY(-4px);
              box-shadow: var(--shadow-xl);
              border-color: var(--danger-500);
            }
          `}</style>
                    </Card>
                </div>
            </main>
        </div>
    );
}
