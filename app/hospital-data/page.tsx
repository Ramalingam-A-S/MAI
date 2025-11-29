'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import VoiceInput from '@/components/VoiceInput';
import { Mic, Send } from 'lucide-react';

export default function HospitalDataPage() {
    const [isVoiceListening, setIsVoiceListening] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        totalBeds: '150',
        freeBeds: '24',
        oxygenCylinders: '45',
        doctorsOnDuty: '12',
        nursesOnDuty: '28',
        incomingEmergencies: '12',
        ambulancesAvailable: '6',
        aqi: '425',
        festivalName: 'Diwali Festival',
        newsSummary: 'Heavy traffic on major highways, air quality deteriorating',
    });

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleVoiceTranscript = (text: string) => {
        // Simple heuristic to map voice to fields (demo purpose)
        console.log("Voice transcript:", text);
        if (text.toLowerCase().includes('bed')) {
            const num = text.match(/\d+/);
            if (num) handleInputChange('freeBeds', num[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const totalBeds = parseInt(formData.totalBeds) || 0;
        const freeBeds = parseInt(formData.freeBeds) || 0;

        if (freeBeds > totalBeds) {
            alert('Validation Error: Free beds cannot exceed Total beds.');
            setIsSubmitting(false);
            return;
        }

        const payload = {
            hospital_id: 'hosp_001', // Hardcoded for demo
            beds_total: parseInt(formData.totalBeds) || 0,
            beds_free: parseInt(formData.freeBeds) || 0,
            oxygen_cylinders: parseInt(formData.oxygenCylinders) || 0,
            ventilators: 10, // Default
            doctors_on_shift: parseInt(formData.doctorsOnDuty) || 0,
            nurses_on_shift: parseInt(formData.nursesOnDuty) || 0,
            incoming_emergencies: parseInt(formData.incomingEmergencies) || 0,
            aqi: parseInt(formData.aqi) || 0,
            festival: formData.festivalName.length > 0,
            news_summary: formData.newsSummary,
        };

        try {
            // Try online submission
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error('API Error');

            const data = await res.json();
            console.log('Submission success:', data);
            alert('Data submitted successfully!');

        } catch (error) {
            console.warn('Online submission failed, trying offline queue:', error);

            // Fallback to offline
            const saved = await import('@/lib/offline-sync').then(m => m.saveSnapshotOffline(payload));
            if (saved) {
                alert('Network offline. Data saved to offline queue and will sync when online.');
            } else {
                alert('Error saving data.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const recentSubmissions = [
        { time: '2 hours ago', beds: '24/150', emergencies: '12', status: 'Normal' },
        { time: '4 hours ago', beds: '26/150', emergencies: '8', status: 'Normal' },
        { time: '6 hours ago', beds: '31/150', emergencies: '6', status: 'Normal' },
    ];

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
                        <h1 style={{ marginBottom: 'var(--space-2)' }}>Enter Hospital Data</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Update current hospital capacity and resource status
                        </p>
                    </div>

                    {/* Voice Input Button */}
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Button
                            variant="primary"
                            onClick={() => setIsVoiceListening(true)}
                            style={{ width: '100%' }}
                        >
                            <Mic size={20} />
                            Use Voice Input
                        </Button>
                    </div>

                    {/* Data Entry Form */}
                    <Card elevated>
                        <form onSubmit={handleSubmit}>
                            <div className="flex flex-col gap-6">
                                {/* Bed Capacity Section */}
                                <div>
                                    <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-400)' }}>
                                        Bed Capacity
                                    </h3>
                                    <div className="grid grid-2 gap-4">
                                        <Input
                                            type="number"
                                            label="Total Beds"
                                            placeholder="150"
                                            value={formData.totalBeds}
                                            onChange={(e) => handleInputChange('totalBeds', e.target.value)}
                                            required
                                        />
                                        <Input
                                            type="number"
                                            label="Free Beds"
                                            placeholder="24"
                                            value={formData.freeBeds}
                                            onChange={(e) => handleInputChange('freeBeds', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Resources Section */}
                                <div>
                                    <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-400)' }}>
                                        Resources
                                    </h3>
                                    <div className="grid grid-2 gap-4">
                                        <Input
                                            type="number"
                                            label="Oxygen Cylinders"
                                            placeholder="45"
                                            value={formData.oxygenCylinders}
                                            onChange={(e) => handleInputChange('oxygenCylinders', e.target.value)}
                                            required
                                        />
                                        <Input
                                            type="number"
                                            label="Doctors on Duty"
                                            placeholder="12"
                                            value={formData.doctorsOnDuty}
                                            onChange={(e) => handleInputChange('doctorsOnDuty', e.target.value)}
                                            required
                                        />
                                        <Input
                                            type="number"
                                            label="Nurses on Duty"
                                            placeholder="28"
                                            value={formData.nursesOnDuty}
                                            onChange={(e) => handleInputChange('nursesOnDuty', e.target.value)}
                                            required
                                        />
                                        <Input
                                            type="number"
                                            label="Ambulances Available"
                                            placeholder="6"
                                            value={formData.ambulancesAvailable}
                                            onChange={(e) => handleInputChange('ambulancesAvailable', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Inflow Section */}
                                <div>
                                    <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-400)' }}>
                                        Emergency Inflow
                                    </h3>
                                    <Input
                                        type="number"
                                        label="Incoming Emergencies (Last Hour)"
                                        placeholder="12"
                                        value={formData.incomingEmergencies}
                                        onChange={(e) => handleInputChange('incomingEmergencies', e.target.value)}
                                        required
                                    />
                                </div>

                                {/* External Factors Section */}
                                <div>
                                    <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-400)' }}>
                                        External Factors
                                    </h3>
                                    <div className="grid grid-2 gap-4">
                                        <Input
                                            type="number"
                                            label="AQI (Auto-fetched)"
                                            placeholder="425"
                                            value={formData.aqi}
                                            onChange={(e) => handleInputChange('aqi', e.target.value)}
                                        />
                                        <Input
                                            label="Festival/Event Name"
                                            placeholder="Diwali Festival"
                                            value={formData.festivalName}
                                            onChange={(e) => handleInputChange('festivalName', e.target.value)}
                                        />
                                    </div>
                                    <div style={{ marginTop: 'var(--space-4)' }}>
                                        <label className="label">News Summary</label>
                                        <textarea
                                            className="input"
                                            rows={3}
                                            placeholder="Auto-populated from news API..."
                                            value={formData.newsSummary}
                                            onChange={(e) => handleInputChange('newsSummary', e.target.value)}
                                            style={{ resize: 'vertical', fontFamily: 'var(--font-sans)' }}
                                        />
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    variant="success"
                                    size="lg"
                                    isLoading={isSubmitting}
                                    style={{ width: '100%' }}
                                >
                                    <Send size={20} />
                                    Submit Snapshot
                                </Button>
                            </div>
                        </form>
                    </Card>

                    {/* Recent Submissions */}
                    <div style={{ marginTop: 'var(--space-6)' }}>
                        <Card>
                            <h3 style={{ marginBottom: 'var(--space-4)' }}>Recent Submissions</h3>
                            <div className="flex flex-col gap-3">
                                {recentSubmissions.map((submission, index) => (
                                    <div
                                        key={index}
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            padding: 'var(--space-3)',
                                            background: 'var(--bg-tertiary)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: '0.875rem',
                                        }}
                                    >
                                        <span style={{ color: 'var(--text-secondary)' }}>{submission.time}</span>
                                        <span>Beds: {submission.beds}</span>
                                        <span>Emergencies: {submission.emergencies}</span>
                                        <span className="badge badge-success">{submission.status}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </main>

            <VoiceInput
                isListening={isVoiceListening}
                setIsListening={setIsVoiceListening}
                onTranscript={handleVoiceTranscript}
                onDemoClick={() => {
                    handleVoiceTranscript("Set free beds to 15");
                    setIsVoiceListening(false);
                }}
            />
        </div>
    );
}
