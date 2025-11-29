'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function SettingsPage() {
    const [isSaving, setIsSaving] = useState(false);
    const [profileData, setProfileData] = useState({
        hospitalName: 'City General Hospital',
        address: '123 Medical Center Drive, Healthcare City',
        contactNumber: '+1 (555) 123-4567',
        emergencyContact: '+1 (555) 911-0000',
    });

    const [alertConfig, setAlertConfig] = useState({
        doctorPhones: '+1-555-1111, +1-555-2222, +1-555-3333',
        adminEmails: 'admin@hospital.com, emergency@hospital.com',
    });

    const [integrationKeys, setIntegrationKeys] = useState({
        smsApiKey: '••••••••••••••••••••',
        emailApiKey: '••••••••••••••••••••',
    });

    const [preferences, setPreferences] = useState({
        enableNotifications: true,
        autoRefresh: true,
        darkMode: true,
    });

    const handleSaveProfile = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Profile saved successfully!');
        }, 1000);
    };

    const handleSaveAlerts = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Alert configuration saved successfully!');
        }, 1000);
    };

    const handleSaveIntegrations = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Integration keys saved successfully!');
        }, 1000);
    };

    const handleSavePreferences = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Preferences saved successfully!');
        }, 1000);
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
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    {/* Header */}
                    <div style={{ marginBottom: 'var(--space-8)' }}>
                        <h1 style={{ marginBottom: 'var(--space-2)' }}>Settings</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Manage your hospital profile and system preferences
                        </p>
                    </div>

                    {/* Hospital Profile */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h3 style={{ marginBottom: 'var(--space-6)', color: 'var(--primary-400)' }}>
                                Hospital Profile
                            </h3>
                            <form onSubmit={handleSaveProfile}>
                                <div className="flex flex-col gap-4">
                                    <Input
                                        label="Hospital Name"
                                        value={profileData.hospitalName}
                                        onChange={(e) => setProfileData({ ...profileData, hospitalName: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Address"
                                        value={profileData.address}
                                        onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                                        required
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Contact Number"
                                            value={profileData.contactNumber}
                                            onChange={(e) => setProfileData({ ...profileData, contactNumber: e.target.value })}
                                            required
                                        />
                                        <Input
                                            label="Emergency Contact"
                                            value={profileData.emergencyContact}
                                            onChange={(e) => setProfileData({ ...profileData, emergencyContact: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" variant="primary" isLoading={isSaving}>
                                        Save Profile
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </div>

                    {/* Alert Configuration */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h3 style={{ marginBottom: 'var(--space-6)', color: 'var(--primary-400)' }}>
                                Alert Configuration
                            </h3>
                            <form onSubmit={handleSaveAlerts}>
                                <div className="flex flex-col gap-4">
                                    <div>
                                        <label className="label">Doctor Phone Numbers</label>
                                        <textarea
                                            className="input"
                                            rows={3}
                                            placeholder="Enter phone numbers separated by commas"
                                            value={alertConfig.doctorPhones}
                                            onChange={(e) => setAlertConfig({ ...alertConfig, doctorPhones: e.target.value })}
                                            style={{ resize: 'vertical', fontFamily: 'var(--font-sans)' }}
                                        />
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                                            Comma-separated list for SMS alerts
                                        </span>
                                    </div>

                                    <div>
                                        <label className="label">Admin Email Addresses</label>
                                        <textarea
                                            className="input"
                                            rows={3}
                                            placeholder="Enter email addresses separated by commas"
                                            value={alertConfig.adminEmails}
                                            onChange={(e) => setAlertConfig({ ...alertConfig, adminEmails: e.target.value })}
                                            style={{ resize: 'vertical', fontFamily: 'var(--font-sans)' }}
                                        />
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                                            Comma-separated list for email notifications
                                        </span>
                                    </div>

                                    <Button type="submit" variant="primary" isLoading={isSaving}>
                                        Save Alert Configuration
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </div>

                    {/* Integration Keys */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h3 style={{ marginBottom: 'var(--space-6)', color: 'var(--primary-400)' }}>
                                Integration Keys
                            </h3>
                            <form onSubmit={handleSaveIntegrations}>
                                <div className="flex flex-col gap-4">
                                    <Input
                                        type="password"
                                        label="SMS API Key"
                                        value={integrationKeys.smsApiKey}
                                        onChange={(e) => setIntegrationKeys({ ...integrationKeys, smsApiKey: e.target.value })}
                                        placeholder="Enter your SMS service API key"
                                    />
                                    <Input
                                        type="password"
                                        label="Email API Key"
                                        value={integrationKeys.emailApiKey}
                                        onChange={(e) => setIntegrationKeys({ ...integrationKeys, emailApiKey: e.target.value })}
                                        placeholder="Enter your email service API key"
                                    />
                                    <div
                                        style={{
                                            padding: 'var(--space-3)',
                                            background: 'var(--warning-900)',
                                            border: '1px solid var(--warning-600)',
                                            borderRadius: 'var(--radius-md)',
                                            color: 'var(--warning-300)',
                                            fontSize: '0.875rem',
                                        }}
                                    >
                                        ⚠️ Keep your API keys secure. Never share them publicly.
                                    </div>
                                    <Button type="submit" variant="primary" isLoading={isSaving}>
                                        Save Integration Keys
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </div>

                    {/* Preferences */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h3 style={{ marginBottom: 'var(--space-6)', color: 'var(--primary-400)' }}>
                                Preferences
                            </h3>
                            <div className="flex flex-col gap-4">
                                <label className="flex items-center justify-between" style={{ cursor: 'pointer' }}>
                                    <span style={{ fontSize: '1rem', fontWeight: 600 }}>Enable Notifications</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.enableNotifications}
                                        onChange={(e) => setPreferences({ ...preferences, enableNotifications: e.target.checked })}
                                        style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                                    />
                                </label>

                                <label className="flex items-center justify-between" style={{ cursor: 'pointer' }}>
                                    <span style={{ fontSize: '1rem', fontWeight: 600 }}>Auto-refresh Dashboard</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.autoRefresh}
                                        onChange={(e) => setPreferences({ ...preferences, autoRefresh: e.target.checked })}
                                        style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                                    />
                                </label>

                                <label className="flex items-center justify-between" style={{ cursor: 'pointer' }}>
                                    <span style={{ fontSize: '1rem', fontWeight: 600 }}>Dark Mode</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.darkMode}
                                        onChange={(e) => setPreferences({ ...preferences, darkMode: e.target.checked })}
                                        style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                                    />
                                </label>

                                <Button variant="primary" onClick={handleSavePreferences} isLoading={isSaving}>
                                    Save Preferences
                                </Button>
                            </div>
                        </Card>
                    </div>
                    {/* Subscription Plan */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h3 style={{ marginBottom: 'var(--space-6)', color: 'var(--primary-400)' }}>
                                Subscription Plan
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                {/* Small Plan */}
                                <div className="border border-gray-700 rounded-lg p-4 bg-gray-800/50">
                                    <h4 className="font-bold text-lg text-blue-400 mb-2">Small</h4>
                                    <p className="text-sm text-gray-400 mb-4">50-150 Beds</p>
                                    <div className="text-2xl font-bold mb-1">₹15k - ₹35k</div>
                                    <div className="text-xs text-gray-500 mb-4">per month</div>
                                    <ul className="text-sm space-y-2 mb-4 text-gray-300">
                                        <li>✓ Surge Prediction</li>
                                        <li>✓ Resource Alerts</li>
                                        <li>✓ Voice Dashboard</li>
                                    </ul>
                                    <Button variant="secondary" className="w-full">Current Plan</Button>
                                </div>

                                {/* Medium Plan */}
                                <div className="border border-blue-500 rounded-lg p-4 bg-blue-900/20 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs px-2 py-1">RECOMMENDED</div>
                                    <h4 className="font-bold text-lg text-blue-400 mb-2">Medium</h4>
                                    <p className="text-sm text-gray-400 mb-4">150-500 Beds</p>
                                    <div className="text-2xl font-bold mb-1">₹40k - ₹80k</div>
                                    <div className="text-xs text-gray-500 mb-4">per month</div>
                                    <ul className="text-sm space-y-2 mb-4 text-gray-300">
                                        <li>✓ All Small features</li>
                                        <li>✓ Stock Management</li>
                                        <li>✓ Basic Agentic Workflows</li>
                                    </ul>
                                    <Button variant="primary" className="w-full">Upgrade</Button>
                                </div>

                                {/* Large Plan */}
                                <div className="border border-gray-700 rounded-lg p-4 bg-gray-800/50">
                                    <h4 className="font-bold text-lg text-blue-400 mb-2">Large</h4>
                                    <p className="text-sm text-gray-400 mb-4">Multi-branch</p>
                                    <div className="text-2xl font-bold mb-1">₹1L - ₹3L</div>
                                    <div className="text-xs text-gray-500 mb-4">per month</div>
                                    <ul className="text-sm space-y-2 mb-4 text-gray-300">
                                        <li>✓ Custom Integrations</li>
                                        <li>✓ Dedicated Support</li>
                                        <li>✓ Advanced Analytics</li>
                                    </ul>
                                    <Button variant="secondary" className="w-full">Contact Sales</Button>
                                </div>
                            </div>

                            <div className="border-t border-gray-700 pt-4">
                                <h4 className="font-semibold mb-3 text-gray-300">Available Add-ons</h4>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm">
                                        Auto-Roster Agent
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm">
                                        Procurement Agent
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm">
                                        Emergency Coordination
                                    </span>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Account Actions */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <h3 style={{ marginBottom: 'var(--space-6)', color: 'var(--primary-400)' }}>
                                Account
                            </h3>
                            <div className="flex flex-col gap-3">
                                <Button variant="secondary" size="lg">
                                    Change Password
                                </Button>
                                <Button variant="danger" size="lg">
                                    Logout
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
