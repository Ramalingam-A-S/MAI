'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, ShieldAlert } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            // Simple mock logic
            if (email.includes('admin')) {
                login('admin');
            } else {
                login('staff');
            }
        }, 1000);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-primary)',
            backgroundImage: 'radial-gradient(circle at 50% 50%, var(--primary-900) 0%, var(--bg-primary) 100%)'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '400px',
                padding: 'var(--space-8)',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                border: '1px solid var(--border-subtle)'
            }}>
                <div className="flex flex-col items-center mb-8">
                    <div className="p-4 rounded-full bg-primary-500/10 mb-4">
                        <ShieldAlert size={48} className="text-primary-500" />
                    </div>
                    <h1 className="text-2xl font-bold text-center">MedCentric AI</h1>
                    <p className="text-gray-400 text-center mt-2">Hospital Surge Prediction System</p>
                </div>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <Input
                        label="Email Address"
                        placeholder="doctor@hospital.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        icon={User}
                        required
                    />

                    <Input
                        type="password"
                        label="Password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        icon={Lock}
                        required
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full mt-4"
                        isLoading={isLoading}
                    >
                        Sign In
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    <p>Demo Credentials:</p>
                    <p>Admin: admin@mai.com / any</p>
                    <p>Staff: staff@mai.com / any</p>
                </div>
            </div>
        </div>
    );
}
