import { HospitalMarker } from '@/components/map/HospitalMap';

export interface TransferOption extends HospitalMarker {
    eta: number; // in minutes
    distance: number; // in km
    score: number; // calculated score for sorting
}

// Mock function to calculate distance between two points (Haversine formula approximation)
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1);
    var dLon = deg2rad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2)
        ;
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number) {
    return deg * (Math.PI / 180)
}

export const getTransferSuggestions = (
    currentLocation: { lat: number; lng: number },
    hospitals: HospitalMarker[]
): TransferOption[] => {
    return hospitals.map(hospital => {
        const distance = getDistanceFromLatLonInKm(currentLocation.lat, currentLocation.lng, hospital.lat, hospital.lng);
        // Mock ETA: assume average speed of 30km/h in city traffic
        const eta = Math.round((distance / 30) * 60) + 5; // +5 mins for traffic/start delay

        // Score logic: 
        // Higher is better.
        // Factors: Beds free (high weight), Risk (low risk is better), ETA (lower is better)

        let riskScore = 0;
        if (hospital.risk === 'low') riskScore = 100;
        if (hospital.risk === 'medium') riskScore = 50;
        if (hospital.risk === 'high') riskScore = 0;

        // Normalize ETA: < 15 mins = 100, > 60 mins = 0
        let etaScore = Math.max(0, 100 - (eta * 1.5));

        // Normalize Beds: > 50 beds = 100
        let bedScore = Math.min(100, hospital.beds_free * 2);

        const totalScore = (riskScore * 0.4) + (etaScore * 0.3) + (bedScore * 0.3);

        return {
            ...hospital,
            distance: parseFloat(distance.toFixed(1)),
            eta,
            score: totalScore
        };
    }).sort((a, b) => b.score - a.score); // Sort by score descending
};
