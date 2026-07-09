'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Custom Icons based on Risk
const createIcon = (color: string) => L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10],
});

const icons = {
    low: createIcon('#10b981'), // Green
    medium: createIcon('#f59e0b'), // Orange
    high: createIcon('#ef4444'), // Red
    current: createIcon('#3b82f6'), // Blue
};

export interface HospitalMarker {
    id: string;
    name: string;
    lat: number;
    lng: number;
    beds_free: number;
    risk: 'low' | 'medium' | 'high';
}

interface HospitalMapProps {
    markers?: HospitalMarker[];
    currentLocation?: { lat: number; lng: number };
    routeTo?: { lat: number; lng: number };
}

const DEFAULT_MARKERS: HospitalMarker[] = [
    { id: '1', name: 'City General Hospital', lat: 28.6139, lng: 77.2090, beds_free: 24, risk: 'medium' },
    { id: '2', name: 'St. Mary\'s Medical Center', lat: 28.6200, lng: 77.2100, beds_free: 48, risk: 'low' },
    { id: '3', name: 'Regional Trauma Center', lat: 28.6050, lng: 77.2150, beds_free: 12, risk: 'high' },
];

function MapController({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, 13);
    }, [center, map]);
    return null;
}

export default function HospitalMap({ markers = DEFAULT_MARKERS, currentLocation, routeTo, incidentLocation }: HospitalMapProps & { incidentLocation?: { lat: number; lng: number; title: string } }) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <div style={{ height: '400px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Loading Map...
            </div>
        );
    }

    // Prioritize incident location, then current location, then default
    const center: [number, number] = incidentLocation
        ? [incidentLocation.lat, incidentLocation.lng]
        : currentLocation
            ? [currentLocation.lat, currentLocation.lng]
            : [28.6139, 77.2090];

    // Create a special icon for incidents
    const incidentIcon = L.divIcon({
        className: 'custom-icon',
        html: `<div style="background-color: #ef4444; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(239, 68, 68, 0.6); display: flex; align-items: center; justifyContent: center; color: white; font-weight: bold; font-size: 14px;">!</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
    });

    return (
        <div style={{ height: '400px', width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', zIndex: 0 }}>
            <MapContainer
                key={`${center[0]}-${center[1]}`} // Unique key to force re-render when center changes
                center={center}
                zoom={11} // Slightly zoomed out to show surroundings
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Current Location Marker */}
                {currentLocation && (
                    <Marker position={[currentLocation.lat, currentLocation.lng]} icon={icons.current}>
                        <Popup>Current Location</Popup>
                    </Marker>
                )}

                {/* Incident Marker */}
                {incidentLocation && (
                    <Marker position={[incidentLocation.lat, incidentLocation.lng]} icon={incidentIcon}>
                        <Popup>
                            <div style={{ color: 'black' }}>
                                <strong>Incident Reported</strong><br />
                                {incidentLocation.title}
                            </div>
                        </Popup>
                    </Marker>
                )}

                {/* Hospital Markers */}
                {markers.map((marker) => (
                    <Marker key={marker.id} position={[marker.lat, marker.lng]} icon={icons[marker.risk]}>
                        <Popup>
                            <div style={{ color: 'black' }}>
                                <strong>{marker.name}</strong><br />
                                Beds Free: {marker.beds_free}<br />
                                Risk: {marker.risk.toUpperCase()}
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {/* Route Polyline */}
                {currentLocation && routeTo && (
                    <Polyline
                        positions={[
                            [currentLocation.lat, currentLocation.lng],
                            [routeTo.lat, routeTo.lng]
                        ]}
                        pathOptions={{ color: '#3b82f6', dashArray: '10, 10', weight: 4 }}
                    />
                )}

                <MapController center={center} />
            </MapContainer>
        </div>
    );
}
