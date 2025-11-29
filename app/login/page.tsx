'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false,
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate login - replace with actual API call
        setTimeout(() => {
            if (formData.email && formData.password) {
                router.push('/dashboard');
            } else {
                setError('Please enter valid credentials');
                setIsLoading(false);
            }
        }, 1000);
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--space-4)',
                background: 'linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background Decorations */}
            <div
                style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-10%',
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, var(--primary-900) 0%, transparent 70%)',
                    opacity: 0.5,
                    borderRadius: '50%',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    bottom: '-10%',
                    left: '-10%',
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, var(--primary-900) 0%, transparent 70%)',
                    opacity: 0.3,
                    borderRadius: '50%',
                }}
            />

            {/* Login Card */}
            <div
                className="card card-elevated"
                style={{
                    maxWidth: '450px',
                    width: '100%',
                    padding: 'var(--space-8)',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                {/* Logo & Title */}
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
                    <h1
                        style={{
                            fontSize: '2rem',
                            fontFamily: 'var(--font-display)',
                            background: 'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: 'var(--space-2)',
                        }}
                    >
                        MedCentric AI
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
                        Hospital Surge Prediction System
                    </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-4">
                        <Input
                            type="email"
                            label="Email"
                            placeholder="doctor@hospital.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />

                        <Input
                            type="password"
                            label="Password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={formData.rememberMe}
                                    onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                />
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                    Remember me
                                </span>
                            </label>

                            <a href="#" style={{ fontSize: '0.875rem', color: 'var(--primary-400)' }}>
                                Forgot password?
                            </a>
                        </div>

                        {error && (
                            <div
                                style={{
                                    padding: 'var(--space-3)',
                                    background: 'var(--danger-900)',
                                    border: '1px solid var(--danger-600)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--danger-300)',
                                    fontSize: '0.875rem',
                                }}
                            >
                                {error}
                            </div>
                        )}

                        <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
                            Login to Dashboard
                        </Button>

                        <div style={{ textAlign: 'center', marginTop: 'var(--space-4)' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                Don't have an account?{' '}
                            </span>
                            <Link href="/register" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                                Create Account
                            </Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
