'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Card from '@/components/ui/Card'; // Assuming Card component exists or I'll use a div
import { getTransferSuggestions, TransferOption } from '@/lib/routingService';
import { HospitalMarker } from '@/components/map/HospitalMap';
import { Navigation, Clock, Activity, Bed } from 'lucide-react';

// Dynamically import map to avoid SSR issues with Leaflet
const HospitalMap = dynamic(() => import('@/components/map/HospitalMap'), {
    ssr: false,
    loading: () => <div className="h-[400px] w-full bg-gray-800 animate-pulse rounded-lg flex items-center justify-center text-gray-500">Loading Map...</div>
});

const MOCK_HOSPITALS: HospitalMarker[] = [
    { id: '1', name: 'City General Hospital', lat: 28.6139, lng: 77.2090, beds_free: 24, risk: 'medium' },
    { id: '2', name: 'St. Mary\'s Medical Center', lat: 28.6200, lng: 77.2100, beds_free: 48, risk: 'low' },
    { id: '3', name: 'Regional Trauma Center', lat: 28.6050, lng: 77.2150, beds_free: 12, risk: 'high' },
    { id: '4', name: 'Northside Clinic', lat: 28.6300, lng: 77.2200, beds_free: 5, risk: 'high' },
    { id: '5', name: 'Green Valley Hospital', lat: 28.5900, lng: 77.2000, beds_free: 30, risk: 'low' },
];

const CURRENT_LOCATION = { lat: 28.6100, lng: 77.2050 }; // Mock current location

export default function TransferSuggestions() {
    const [suggestions, setSuggestions] = useState<TransferOption[]>([]);
    const [selectedHospital, setSelectedHospital] = useState<TransferOption | null>(null);

    useEffect(() => {
        const results = getTransferSuggestions(CURRENT_LOCATION, MOCK_HOSPITALS);
        setSuggestions(results);
        if (results.length > 0) {
            setSelectedHospital(results[0]); // Select top recommendation by default
        }
    }, []);

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg">
            <div className="p-4 border-b border-gray-800 flex justify-between items-center">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                    <Navigation size={20} className="text-blue-400" />
                    Transfer Suggestions
                </h3>
                <span className="text-xs font-mono text-gray-500 bg-gray-800 px-2 py-1 rounded">
                    {suggestions.length} Candidates Found
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* Map Section */}
                <div className="lg:col-span-2 h-[400px] relative z-0">
                    <HospitalMap
                        markers={suggestions}
                        currentLocation={CURRENT_LOCATION}
                        routeTo={selectedHospital ? { lat: selectedHospital.lat, lng: selectedHospital.lng } : undefined}
                    />
                </div>

                {/* List Section */}
                <div className="lg:col-span-1 border-l border-gray-800 max-h-[400px] overflow-y-auto bg-gray-900/50">
                    <div className="p-2 space-y-2">
                        {suggestions.map((hospital, idx) => (
                            <div
                                key={hospital.id}
                                onClick={() => setSelectedHospital(hospital)}
                                className={`p-3 rounded-lg cursor-pointer transition-all border ${selectedHospital?.id === hospital.id
                                    ? 'bg-blue-500/10 border-blue-500/50'
                                    : 'bg-gray-800/30 border-gray-700/50 hover:bg-gray-800'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className={`font-medium text-sm ${selectedHospital?.id === hospital.id ? 'text-blue-400' : 'text-gray-200'}`}>
                                        {idx + 1}. {hospital.name}
                                    </h4>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${hospital.risk === 'low' ? 'bg-green-500/20 text-green-400' :
                                        hospital.risk === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                            'bg-red-500/20 text-red-400'
                                        }`}>
                                        {hospital.risk} Risk
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                                    <div className="flex items-center gap-1.5">
                                        <Clock size={14} />
                                        <span>{hospital.eta} mins</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Bed size={14} />
                                        <span>{hospital.beds_free} beds</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Navigation size={14} />
                                        <span>{hospital.distance} km</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Activity size={14} />
                                        <span>Score: {Math.round(hospital.score)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
