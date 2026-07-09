'use client';

import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import StatusCard from '@/components/dashboard/StatusCard';
import SurgePanel from '@/components/dashboard/SurgePanel';
import ActionBox from '@/components/dashboard/ActionBox';
import InflowChart from '@/components/dashboard/InflowChart';
import { Bed, AlertCircle, Truck, Wind, Users, Activity, Zap, MapPin } from 'lucide-react';
import { useDashboardData } from '@/hooks/useDashboardData';
import AnalysisResult from '@/components/dashboard/AnalysisResult';
import Card from '@/components/ui/Card';
import TransferSuggestions from '@/components/dashboard/TransferSuggestions';
import NewsFeed from '@/components/dashboard/NewsFeed';
import OfflineQueue from '@/components/dashboard/OfflineQueue';
import ResourcePanel from '@/components/dashboard/ResourcePanel';
import dynamic from 'next/dynamic';
// Dynamically import map to avoid "window is not defined" during SSR
const HospitalMap = dynamic(() => import('@/components/map/HospitalMap'), { ssr: false });
import { geocodeLocation } from '@/lib/geocoding';
import { getNearbyHospitals, Hospital } from '@/lib/hospitals';
import { useState } from 'react';

export default function DashboardPage() {
    const { data, isLoading } = useDashboardData();
    const [selectedIncident, setSelectedIncident] = useState<{ lat: number; lng: number; title: string } | undefined>(undefined);
    const [nearbyHospitals, setNearbyHospitals] = useState<Hospital[]>([]);

    const handleViewOnMap = (article: any) => {
        const location = geocodeLocation(article.title) || geocodeLocation(article.summary || '');
        if (location) {
            setSelectedIncident({ lat: location.lat, lng: location.lng, title: article.title });
            const hospitals = getNearbyHospitals(location.lat, location.lng);
            setNearbyHospitals(hospitals);

            // Scroll to map
            document.getElementById('hospital-map-container')?.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert(`Could not locate incident: "${article.title}"`);
        }
    };

    // Default / Loading State
    if (isLoading || !data || data.empty) {
        return (
            <div style={{ display: 'flex', minHeight: '100vh' }}>
                <Sidebar />
                <main style={{ flex: 1, padding: 'var(--space-8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="spinner"></div>
                </main>
            </div>
        );
    }

    const snapshot = data.snapshot_id || {};

    // Helper to format trend
    const formatTrend = (val: number) => ({
        value: `${Math.abs(val)}%`,
        isPositive: val > 0
    });

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />

            <main
                style={{
                    flex: 1,
                    padding: 'var(--space-8)',
                    background: 'radial-gradient(circle at 50% 0%, #1a1a2e 0%, var(--bg-primary) 100%)',
                    overflow: 'auto',
                    position: 'relative',
                }}
            >
                {/* Background Mesh Gradient */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '500px',
                        background: 'radial-gradient(circle at 50% -20%, rgba(59, 130, 246, 0.15), transparent 70%)',
                        pointerEvents: 'none',
                        zIndex: 0,
                    }}
                />

                <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Hospital Command Center</h1>
                            <p className="text-gray-400">Real-time capacity monitoring and AI-driven resource allocation</p>
                        </div>
                        <div className="flex gap-4 items-center">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                Auto-run Active
                            </div>
                            <div className="text-right">
                                <div className="text-sm text-gray-400">Last Updated</div>
                                <div className="font-mono">{new Date().toLocaleTimeString()}</div>
                            </div>
                        </div>
                    </div>

                    {/* Status Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <StatusCard
                            title="Total Capacity"
                            value={`${data.latest.beds_free}/${data.latest.beds_total}`}
                            subtitle="Beds Available"
                            icon={Activity}
                            trend={formatTrend(-5)}
                            variant={data.latest.beds_free < 10 ? 'danger' : 'warning'}
                        />
                        <StatusCard
                            title="Oxygen Supply"
                            value={`${data.latest.oxygen_cylinders}`}
                            subtitle="Cylinders"
                            icon={Wind}
                            trend={formatTrend(-12)}
                            variant="warning"
                        />
                        <StatusCard
                            title="Medical Staff"
                            value={`${data.latest.doctors_on_shift + data.latest.nurses_on_shift}`}
                            subtitle="Active Personnel"
                            icon={Users}
                            variant="success"
                        />
                        <StatusCard
                            title="Incoming"
                            value={`${data.latest.incoming_emergencies}`}
                            subtitle="Pending Cases"
                            icon={Truck}
                            trend={formatTrend(15)}
                            variant="danger"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Analysis Column */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Analysis Result */}
                            <AnalysisResult data={data.analysis} />

                            {/* Live Inflow Graph */}
                            <InflowChart data={data.history || []} />

                            {/* Hospital Map (Dynamic) */}
                            <div id="hospital-map-container">
                                <Card>
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                        <MapPin size={20} className="text-blue-400" />
                                        Live Incident Map
                                    </h3>
                                    <HospitalMap
                                        incidentLocation={selectedIncident}
                                        markers={nearbyHospitals.length > 0 ? nearbyHospitals : undefined}
                                    />
                                </Card>
                            </div>

                            {/* Transfer Suggestions Map (Legacy/Static) */}
                            {/* <TransferSuggestions /> */}
                        </div>

                        {/* Sidebar Column */}
                        <div className="space-y-8">
                            {/* Action Plan */}
                            <ActionBox
                                actions={(data.analysis?.recommended_actions || []).map((action: string, i: number) => ({
                                    id: i.toString(),
                                    text: action,
                                    priority: 'high',
                                    completed: false
                                }))}
                            />

                            {/* Agent Actions Panel (New) */}
                            <Card elevated>
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Zap size={20} className="text-yellow-400" />
                                    Recent Agent Actions
                                </h3>
                                <div className="space-y-4">
                                    <div className="p-3 bg-gray-800/50 rounded border border-gray-700 text-sm">
                                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                                            <span>Just now</span>
                                            <span className="text-green-400">Completed</span>
                                        </div>
                                        <p>Analyzed snapshot H_HIGH_01 via Cron.</p>
                                    </div>
                                    <div className="p-3 bg-gray-800/50 rounded border border-gray-700 text-sm">
                                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                                            <span>2 mins ago</span>
                                            <span className="text-blue-400">Sent</span>
                                        </div>
                                        <p>Dispatched alert to Dr. Sharma (Cardiology).</p>
                                    </div>
                                </div>
                            </Card>

                            {/* Offline Queue Manager */}
                            <OfflineQueue />

                            {/* Surge Prediction */}
                            <SurgePanel
                                predictions={{
                                    oneHour: Math.round((data.analysis?.predicted_additional_patients_6h || 0) / 6),
                                    sixHour: data.analysis?.predicted_additional_patients_6h || 0,
                                    twentyFourHour: (data.analysis?.predicted_additional_patients_6h || 0) * 4
                                }}
                                confidence={data.analysis?.confidence_score ? Math.round(data.analysis.confidence_score * 100) : 0}
                                triggers={[
                                    { name: `AQI: ${snapshot.aqi || 0}`, severity: (snapshot.aqi || 0) > 200 ? 'high' : 'low' },
                                    { name: `Festival: ${snapshot.festival ? 'Yes' : 'No'}`, severity: snapshot.festival ? 'medium' : 'low' }
                                ]}
                                riskLevel={data.analysis?.risk_level || 'low'}
                            />



                            {/* Resource Monitor (New) */}
                            <ResourcePanel />

                            {/* News Feed */}
                            <div className="h-[400px]">
                                <NewsFeed onViewOnMap={handleViewOnMap} />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
