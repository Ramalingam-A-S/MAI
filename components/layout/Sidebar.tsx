'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileText,
    Building,
    AlertTriangle,
    Bell,
    Settings,
    LogOut,
} from 'lucide-react';
import GlobalVoiceControl from '../GlobalVoiceControl';

const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Enter Hospital Data', href: '/hospital-data', icon: FileText },
    { name: 'Multi-Hospital View', href: '/multi-hospital', icon: Building },
    { name: 'Mass Casualty Mode', href: '/mass-casualty', icon: AlertTriangle },
    { name: 'Alerts History', href: '/alerts', icon: Bell },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();

    const handleLogout = () => {
        // Handle logout logic here
        window.location.href = '/login';
    };

    return (
        <aside
            style={{
                width: '280px',
                height: '100vh',
                background: 'var(--bg-secondary)',
                borderRight: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                position: 'sticky',
                top: 0,
            }}
        >
            {/* Logo */}
            <div
                style={{
                    padding: 'var(--space-6)',
                    borderBottom: '1px solid var(--border-subtle)',
                }}
            >
                <h1
                    style={{
                        fontSize: '1.5rem',
                        fontFamily: 'var(--font-display)',
                        background: 'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    MedCentric AI
                </h1>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: 'var(--space-4)', overflow: 'auto' }}>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <li key={item.href} style={{ marginBottom: 'var(--space-2)' }}>
                                <Link
                                    href={item.href}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-3)',
                                        padding: 'var(--space-3) var(--space-4)',
                                        borderRadius: 'var(--radius-lg)',
                                        color: isActive ? 'var(--primary-400)' : 'var(--text-secondary)',
                                        background: isActive ? 'var(--bg-elevated)' : 'transparent',
                                        textDecoration: 'none',
                                        transition: 'all var(--transition-base)',
                                        fontSize: '1rem',
                                        fontWeight: isActive ? 600 : 500,
                                    }}
                                    className={isActive ? '' : 'sidebar-link'}
                                >
                                    <Icon size={20} />
                                    <span>{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Voice Control */}
            <div style={{ padding: '0 var(--space-4)' }}>
                <GlobalVoiceControl />
            </div>

            {/* Logout Button */}
            <div
                style={{
                    padding: 'var(--space-4)',
                    borderTop: '1px solid var(--border-subtle)',
                }}
            >
                <button
                    onClick={handleLogout}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-3) var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        color: 'var(--danger-400)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 500,
                        transition: 'all var(--transition-base)',
                    }}
                    className="sidebar-link"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>

            <style jsx>{`
        .sidebar-link:hover {
          background: var(--bg-elevated);
          color: var(--text-primary);
        }
      `}</style>
        </aside>
    );
}
