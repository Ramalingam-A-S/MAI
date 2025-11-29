'use client';

import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import AdminConsole from '@/components/admin/AdminConsole';
import { useAuth } from '@/context/AuthContext';

export default function AdminPage() {
    const { user } = useAuth();

    if (!user || user.role !== 'admin') {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
                    <p className="text-gray-400">You must be an administrator to view this page.</p>
                </div>
            </div>
        );
    }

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
                <div style={{ marginBottom: 'var(--space-8)' }}>
                    <h1 style={{ marginBottom: 'var(--space-2)' }}>Admin Console</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Review and approve autonomous agent actions
                    </p>
                </div>

                <AdminConsole />
            </main>
        </div>
    );
}
