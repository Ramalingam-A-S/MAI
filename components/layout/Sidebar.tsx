'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileText,
    AlertTriangle,
    Bell,
    Settings,
    LogOut,
} from 'lucide-react';
import GlobalVoiceControl from '../GlobalVoiceControl';
import Logo from '../ui/Logo';
import { MapIcon, ResourceIcon } from '../ui/CustomIcons';

const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Enter Hospital Data', href: '/hospital-data', icon: ResourceIcon },
    { name: 'Multi-Hospital View', href: '/multi-hospital', icon: MapIcon },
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
            className="glass-panel"
            style={{
                width: '280px',
                height: '100vh',
                borderRight: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                position: 'sticky',
                top: 0,
                zIndex: 50,
            }}
        >
            {/* Logo */}
            <div
                style={{
                    padding: 'var(--space-8) var(--space-6)',
                    borderBottom: '1px solid var(--glass-border)',
                }}
            >
                <Logo />
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: 'var(--space-6) var(--space-4)', overflow: 'auto' }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-3)',
                                        padding: 'var(--space-3) var(--space-4)',
                                        borderRadius: 'var(--radius-lg)',
                                        color: isActive ? '#fff' : 'var(--text-secondary)',
                                        background: isActive ? 'linear-gradient(90deg, rgba(59, 130, 246, 0.2), transparent)' : 'transparent',
                                        borderLeft: isActive ? '3px solid var(--primary-500)' : '3px solid transparent',
                                        textDecoration: 'none',
                                        transition: 'all var(--transition-base)',
                                        fontSize: '0.95rem',
                                        fontWeight: isActive ? 600 : 500,
                                    }}
                                    className={isActive ? 'active-link' : 'sidebar-link'}
                                >
                                    <Icon size={20} className={isActive ? 'text-blue-400' : 'text-current'} isActive={isActive} />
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
                    padding: 'var(--space-6) var(--space-4)',
                    borderTop: '1px solid var(--glass-border)',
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
                        color: 'var(--danger-500)',
                        background: 'transparent',
                        border: '1px solid transparent',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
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
          background: rgba(255, 255, 255, 0.03) !important;
          color: var(--text-primary) !important;
        }
      `}</style>
        </aside>
    );
}
