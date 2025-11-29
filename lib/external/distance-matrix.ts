import axios from 'axios';
import { Coordinates } from './routing';

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

export interface TravelTimeResult {
    distanceKm: number;
    durationMinutes: number;
}

/**
 * Calculates travel time and distance between two points.
 * Uses Google Maps Distance Matrix API if key is available, otherwise falls back to Haversine.
 */
export async function getTravelTime(origin: Coordinates, destination: Coordinates): Promise<TravelTimeResult> {
    if (GOOGLE_MAPS_API_KEY) {
        try {
            const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin.lat},${origin.lng}&destinations=${destination.lat},${destination.lng}&key=${GOOGLE_MAPS_API_KEY}`;
            const response = await axios.get(url);

            if (response.data.status === 'OK' && response.data.rows[0].elements[0].status === 'OK') {
                const element = response.data.rows[0].elements[0];
                return {
                    distanceKm: element.distance.value / 1000,
                    durationMinutes: Math.round(element.duration.value / 60)
                };
            }
        } catch (error) {
            console.warn('Google Maps API failed, falling back to Haversine:', error);
        }
    }

    // Fallback: Haversine + Heuristic
    return calculateHaversineWithTraffic(origin, destination);
}

function calculateHaversineWithTraffic(origin: Coordinates, destination: Coordinates): TravelTimeResult {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(destination.lat - origin.lat);
    const dLon = deg2rad(destination.lng - origin.lng);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(origin.lat)) * Math.cos(deg2rad(destination.lat)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distanceKm = R * c;

    // Heuristic: 
    // - Base speed: 30 km/h (urban average) -> 2 mins per km
    // - Traffic penalty: +5 mins fixed overhead
    const durationMinutes = Math.round(distanceKm * 2 + 5);

    return {
        distanceKm: parseFloat(distanceKm.toFixed(1)),
        durationMinutes
    };
}

function deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
}
