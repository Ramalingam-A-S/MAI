import { getTravelTime } from './distance-matrix';

export interface Coordinates {
    lat: number;
    lng: number;
}

export interface HospitalLocation {
    id: string;
    name: string;
    coords: Coordinates;
    beds_free: number;
    specialties: string[];
}

export interface TransferTarget {
    hospital: HospitalLocation;
    distanceKm: number;
    travelTimeMinutes: number;
    score: number; // Higher is better
}

export async function rankTransferTargets(
    sourceCoords: Coordinates,
    candidates: HospitalLocation[],
    requiredSpecialty?: string
): Promise<TransferTarget[]> {

    const scoredTargets = await Promise.all(candidates.map(async (hospital) => {
        const { distanceKm, durationMinutes } = await getTravelTime(sourceCoords, hospital.coords);

        // Scoring Logic:
        // - Distance: Lower is better (max 50 pts)
        // - Capacity: Higher is better (max 50 pts)
        // - Specialty: Bonus 20 pts if matches

        let score = 0;

        // Distance score (inverse)
        // < 5km = 50pts, > 50km = 0pts
        score += Math.max(0, 50 - distanceKm);

        // Capacity score
        // 1 bed = 5pts, max 50pts
        score += Math.min(50, hospital.beds_free * 5);

        // Specialty Bonus
        if (requiredSpecialty && hospital.specialties.includes(requiredSpecialty)) {
            score += 20;
        }

        return {
            hospital,
            distanceKm,
            travelTimeMinutes: durationMinutes,
            score: parseFloat(score.toFixed(1))
        };
    }));

    return scoredTargets.sort((a, b) => b.score - a.score); // Descending score
}

