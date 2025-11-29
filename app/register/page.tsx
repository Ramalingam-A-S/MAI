'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        fullName: '',
        hospitalName: '',
        role: 'doctor',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const roleOptions = [
        { value: 'admin', label: 'Admin' },
        { value: 'doctor', label: 'Doctor' },
        { value: 'nurse', label: 'Nurse' },
    ];

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.fullName) newErrors.fullName = 'Full name is required';
        if (!formData.hospitalName) newErrors.hospitalName = 'Hospital name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        // Simulate registration - replace with actual API call
        setTimeout(() => {
            router.push('/dashboard');
        }, 1500);
    };

    const getPasswordStrength = () => {
        const { password } = formData;
        if (!password) return { strength: 0, label: '' };
        if (password.length < 6) return { strength: 33, label: 'Weak', color: 'var(--danger-500)' };
        if (password.length < 10) return { strength: 66, label: 'Medium', color: 'var(--warning-500)' };
        return { strength: 100, label: 'Strong', color: 'var(--success-500)' };
    };

    const passwordStrength = getPasswordStrength();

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

            {/* Register Card */}
            <div
                className="card card-elevated"
                style={{
                    maxWidth: '500px',
                    width: '100%',
                    padding: 'var(--space-8)',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                {/* Logo & Title */}
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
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
                        Create Account
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
                        Join MedCentric AI
                    </p>
                </div>

                {/* Register Form */}
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-4">
                        <Input
                            label="Full Name"
                            placeholder="Dr. John Doe"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            error={errors.fullName}
                            required
                        />

                        <Input
                            label="Hospital Name"
                            placeholder="City General Hospital"
                            value={formData.hospitalName}
                            onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                            error={errors.hospitalName}
                            required
                        />

                        <Select
                            label="Role"
                            options={roleOptions}
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            required
                        />

                        <Input
                            type="email"
                            label="Email"
                            placeholder="doctor@hospital.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            error={errors.email}
                            required
                        />

                        <div>
                            <Input
                                type="password"
                                label="Password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                error={errors.password}
                                required
                            />
                            {formData.password && (
                                <div style={{ marginTop: 'var(--space-2)' }}>
                                    <div
                                        style={{
                                            width: '100%',
                                            height: '6px',
                                            background: 'var(--bg-tertiary)',
                                            borderRadius: 'var(--radius-full)',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: `${passwordStrength.strength}%`,
                                                height: '100%',
                                                background: passwordStrength.color,
                                                borderRadius: 'var(--radius-full)',
                                                transition: 'all var(--transition-base)',
                                            }}
                                        />
                                    </div>
                                    <span style={{ fontSize: '0.75rem', color: passwordStrength.color }}>
                                        {passwordStrength.label}
                                    </span>
                                </div>
                            )}
                        </div>

                        <Input
                            type="password"
                            label="Confirm Password"
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            error={errors.confirmPassword}
                            required
                        />

                        <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
                            Create Account
                        </Button>

                        <div style={{ textAlign: 'center', marginTop: 'var(--space-2)' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                Already have an account?{' '}
                            </span>
                            <Link href="/login" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                                Login
                            </Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
