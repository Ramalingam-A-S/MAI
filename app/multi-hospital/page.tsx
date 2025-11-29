'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import HospitalTable from '@/components/HospitalTable';
import Button from '@/components/ui/Button';
import { Navigation, FileDown } from 'lucide-react';
import dynamic from 'next/dynamic';
import { rankTransferTargets, HospitalLocation, TransferTarget } from '@/lib/external/routing';

const HospitalMap = dynamic(() => import('@/components/map/HospitalMap'), {
    ssr: false,
    loading: () => <p>Loading Map...</p>
});

// Mock Current Location (e.g., the current hospital)
const CURRENT_LOCATION = { lat: 28.6100, lng: 77.2300 };

const MOCK_HOSPITALS: HospitalLocation[] = [
    {
        id: '1',
        name: 'City General Hospital',
        coords: { lat: 28.6139, lng: 77.2090 },
        beds_free: 24,
        specialties: ['Trauma', 'Cardiology']
    },
    {
        id: '2',
        name: 'St. Mary\'s Medical Center',
        coords: { lat: 28.6200, lng: 77.2100 },
        beds_free: 48,
        specialties: ['Pediatrics', 'General']
    },
    {
        id: '3',
        name: 'Regional Trauma Center',
        coords: { lat: 28.6050, lng: 77.2150 },
        beds_free: 12,
        specialties: ['Trauma', 'Neurology']
    },
    {
        id: '4',
        name: 'Metro Hospital',
        coords: { lat: 28.5900, lng: 77.2400 },
        beds_free: 36,
        specialties: ['General']
    },
    {
        id: '5',
        name: 'Community Health Center',
        coords: { lat: 28.6300, lng: 77.2200 },
        beds_free: 8,
        specialties: ['General']
    },
];

export default function MultiHospitalPage() {
    const [targets, setTargets] = useState<TransferTarget[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRouting() {
            setLoading(true);
            try {
                const ranked = await rankTransferTargets(CURRENT_LOCATION, MOCK_HOSPITALS, 'Trauma');
                setTargets(ranked);
            } catch (error) {
                console.error('Routing failed:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchRouting();
    }, []);

    const bestAlternative = targets[0];

    // Map targets to table format
    const tableData = targets.map(t => ({
        name: t.hospital.name,
        freeBeds: t.hospital.beds_free,
        totalBeds: 100, // Mock total
        oxygenStatus: 80, // Mock oxygen
        distance: t.distanceKm,
        riskLevel: t.hospital.beds_free > 30 ? 'low' : t.hospital.beds_free > 15 ? 'medium' : 'high' as 'low' | 'medium' | 'high'
    }));

    // Map markers for the map component
    const mapMarkers = targets.map(t => ({
        id: t.hospital.id,
        name: t.hospital.name,
        lat: t.hospital.coords.lat,
        lng: t.hospital.coords.lng,
        beds_free: t.hospital.beds_free,
        risk: (t.hospital.beds_free > 30 ? 'low' : t.hospital.beds_free > 15 ? 'medium' : 'high') as 'low' | 'medium' | 'high'
    }));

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
                {/* Header */}
                <div style={{ marginBottom: 'var(--space-8)' }}>
                    <h1 style={{ marginBottom: 'var(--space-2)' }}>Multi-Hospital View</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Compare capacity across nearby hospitals for optimal patient distribution
                    </p>
                </div>

                {/* Recommendation Card */}
                {!loading && bestAlternative && (
                    <div style={{ marginBottom: 'var(--space-6)' }}>
                        <Card elevated>
                            <div style={{
                                padding: 'var(--space-6)',
                                background: 'linear-gradient(135deg, var(--success-900), var(--success-800))',
                                border: '2px solid var(--success-600)',
                                borderRadius: 'var(--radius-lg)'
                            }}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 style={{ marginBottom: 'var(--space-2)', color: 'var(--success-200)' }}>
                                            Recommended Alternative Hospital
                                        </h3>
                                        <p style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                                            {bestAlternative.hospital.name}
                                        </p>
                                        <div className="flex items-center gap-4" style={{ fontSize: '1rem', color: 'var(--success-300)' }}>
                                            <span>{bestAlternative.hospital.beds_free} free beds available</span>
                                            <span>•</span>
                                            <span>{bestAlternative.distanceKm} km away</span>
                                            <span>•</span>
                                            <span>~{bestAlternative.travelTimeMinutes} min ETA</span>
                                        </div>
                                    </div>
                                    <Button variant="success" size="lg">
                                        <Navigation size={20} />
                                        Get Directions
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Export Buttons */}
                <div className="flex gap-3" style={{ marginBottom: 'var(--space-6)' }}>
                    <Button variant="secondary">
                        <FileDown size={18} />
                        Export to PDF
                    </Button>
                    <Button variant="secondary">
                        <FileDown size={18} />
                        Export to CSV
                    </Button>
                </div>

                {/* Interactive Map */}
                <div style={{ marginBottom: 'var(--space-8)' }}>
                    <h3 style={{ marginBottom: 'var(--space-4)' }}>Hospital Network Map</h3>
                    <div style={{
                        height: '400px',
                        background: 'var(--bg-tertiary)',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-subtle)',
                        overflow: 'hidden'
                    }}>
                        <HospitalMap
                            markers={mapMarkers}
                            currentLocation={CURRENT_LOCATION}
                            routeTo={bestAlternative ? {
                                lat: bestAlternative.hospital.coords.lat,
                                lng: bestAlternative.hospital.coords.lng
                            } : undefined}
                        />
                    </div>
                </div>

                {/* Hospital Comparison Table */}
                <Card elevated>
                    <h3 style={{ marginBottom: 'var(--space-6)' }}>Hospital Comparison</h3>
                    <HospitalTable hospitals={tableData} />
                </Card>
            </main >
        </div >
    );
}

