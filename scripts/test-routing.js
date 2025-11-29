// Logic from routing.ts (Manually transpiled for verification)
function calculateDistance(coord1, coord2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(coord2.lat - coord1.lat);
    const dLon = deg2rad(coord2.lng - coord1.lng);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(coord1.lat)) * Math.cos(deg2rad(coord2.lat)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

function rankTransferTargets(sourceCoords, candidates, requiredSpecialty) {
    return candidates
        .map(hospital => {
            const distance = calculateDistance(sourceCoords, hospital.coords);
            // Mock travel time: 2 mins per km + 5 mins base traffic
            const travelTime = Math.round(distance * 2 + 5);

            // Scoring Logic:
            // - Distance: Lower is better (max 50 pts)
            // - Capacity: Higher is better (max 50 pts)
            // - Specialty: Bonus 20 pts if matches

            let score = 0;

            // Distance score (inverse)
            // < 5km = 50pts, > 50km = 0pts
            score += Math.max(0, 50 - distance);

            // Capacity score
            // 1 bed = 5pts, max 50pts
            score += Math.min(50, hospital.beds_free * 5);

            // Specialty Bonus
            if (requiredSpecialty && hospital.specialties.includes(requiredSpecialty)) {
                score += 20;
            }

            return {
                hospital,
                distanceKm: parseFloat(distance.toFixed(1)),
                travelTimeMinutes: travelTime,
                score: parseFloat(score.toFixed(1))
            };
        })
        .sort((a, b) => b.score - a.score); // Descending score
}

// Test Data
const source = { lat: 40.7128, lng: -74.0060 }; // NYC
const candidates = [
    {
        id: 'h1',
        name: 'Nearby Full Hospital',
        coords: { lat: 40.7138, lng: -74.0070 }, // Very close
        beds_free: 0,
        specialties: ['Trauma']
    },
    {
        id: 'h2',
        name: 'Far Empty Hospital',
        coords: { lat: 40.7500, lng: -73.9000 }, // Further away
        beds_free: 20,
        specialties: ['Trauma']
    },
    {
        id: 'h3',
        name: 'Medium Distance Wrong Specialty',
        coords: { lat: 40.7300, lng: -73.9500 },
        beds_free: 10,
        specialties: ['Pediatrics']
    }
];

console.log('Testing Routing Logic...');
const results = rankTransferTargets(source, candidates, 'Trauma');

results.forEach((r, i) => {
    console.log(`\nRank ${i + 1}: ${r.hospital.name}`);
    console.log(`Distance: ${r.distanceKm} km`);
    console.log(`Beds Free: ${r.hospital.beds_free}`);
    console.log(`Score: ${r.score}`);
});

// Assertions
// H2 should be first because it has beds and is trauma, even if far?
// H1 is close (50pts) but 0 beds (0pts) + Trauma (20pts) = 70pts roughly
// H2 is far (~10km -> 40pts) + 20 beds (50pts) + Trauma (20pts) = 110pts roughly
// So H2 should win.

if (results[0].hospital.id === 'h2') {
    console.log('\nPASS: Far Empty Hospital ranked first (Capacity outweighs distance).');
} else {
    console.error('\nFAIL: Ranking logic unexpected.');
}
