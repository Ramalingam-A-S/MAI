export interface Coordinates {
    lat: number;
    lng: number;
    name: string;
}

const CITY_COORDINATES: Record<string, Coordinates> = {
    'delhi': { lat: 28.6139, lng: 77.2090, name: 'Delhi' },
    'new delhi': { lat: 28.6139, lng: 77.2090, name: 'New Delhi' },
    'mumbai': { lat: 19.0760, lng: 72.8777, name: 'Mumbai' },
    'bangalore': { lat: 12.9716, lng: 77.5946, name: 'Bangalore' },
    'bengaluru': { lat: 12.9716, lng: 77.5946, name: 'Bengaluru' },
    'chennai': { lat: 13.0827, lng: 80.2707, name: 'Chennai' },
    'kolkata': { lat: 22.5726, lng: 88.3639, name: 'Kolkata' },
    'hyderabad': { lat: 17.3850, lng: 78.4867, name: 'Hyderabad' },
    'ahmedabad': { lat: 23.0225, lng: 72.5714, name: 'Ahmedabad' },
    'pune': { lat: 18.5204, lng: 73.8567, name: 'Pune' },
    'jaipur': { lat: 26.9124, lng: 75.7873, name: 'Jaipur' },
    'lucknow': { lat: 26.8467, lng: 80.9462, name: 'Lucknow' },
    'kanpur': { lat: 26.4499, lng: 80.3319, name: 'Kanpur' },
    'nagpur': { lat: 21.1458, lng: 79.0882, name: 'Nagpur' },
    'indore': { lat: 22.7196, lng: 75.8577, name: 'Indore' },
    'thane': { lat: 19.2183, lng: 72.9781, name: 'Thane' },
    'bhopal': { lat: 23.2599, lng: 77.4126, name: 'Bhopal' },
    'visakhapatnam': { lat: 17.6868, lng: 83.2185, name: 'Visakhapatnam' },
    'patna': { lat: 25.5941, lng: 85.1376, name: 'Patna' },
    'vadodara': { lat: 22.3072, lng: 73.1812, name: 'Vadodara' },
    'ghaziabad': { lat: 28.6692, lng: 77.4538, name: 'Ghaziabad' },
    'ludhiana': { lat: 30.9010, lng: 75.8573, name: 'Ludhiana' },
    'agra': { lat: 27.1767, lng: 78.0081, name: 'Agra' },
    'nashik': { lat: 19.9975, lng: 73.7898, name: 'Nashik' },
    'ranchi': { lat: 23.3441, lng: 85.3096, name: 'Ranchi' },
    'meerut': { lat: 28.9845, lng: 77.7064, name: 'Meerut' },
    'rajkot': { lat: 22.3039, lng: 70.8022, name: 'Rajkot' },
    'srinagar': { lat: 34.0837, lng: 74.7973, name: 'Srinagar' },
    'amritsar': { lat: 31.6340, lng: 74.8723, name: 'Amritsar' },
    'allahabad': { lat: 25.4358, lng: 81.8463, name: 'Allahabad' },
    'prayagraj': { lat: 25.4358, lng: 81.8463, name: 'Prayagraj' },
    'varanasi': { lat: 25.3176, lng: 82.9739, name: 'Varanasi' },
    'coimbatore': { lat: 11.0168, lng: 76.9558, name: 'Coimbatore' },
    'sri lanka': { lat: 7.8731, lng: 80.7718, name: 'Sri Lanka' },
    'colombo': { lat: 6.9271, lng: 79.8612, name: 'Colombo' },

    // Heuristics for specific hospitals/landmarks
    'sterling hospitals': { lat: 23.0500, lng: 72.5200, name: 'Ahmedabad' },
    'sterling hospital': { lat: 23.0500, lng: 72.5200, name: 'Ahmedabad' },
    'pmch': { lat: 25.6154, lng: 85.1473, name: 'Patna' }, // Patna Medical College Hospital
    'aiims': { lat: 28.5659, lng: 77.2111, name: 'Delhi' }, // Default to Delhi AIIMS if unspecified
    'pgimer': { lat: 30.7613, lng: 76.7755, name: 'Chandigarh' },
    'nimhans': { lat: 12.9345, lng: 77.5946, name: 'Bangalore' },
    'cmc': { lat: 12.9250, lng: 79.1333, name: 'Vellore' },
    'nanavati': { lat: 19.0968, lng: 72.8407, name: 'Mumbai' }, // Nanavati Max Hospital
};

export function geocodeLocation(text: string): Coordinates | null {
    const lowerText = text.toLowerCase();

    // Check for exact matches first
    for (const city in CITY_COORDINATES) {
        // Use word boundary check to avoid partial matches (e.g., "male" in "female")
        const regex = new RegExp(`\\b${city}\\b`, 'i');
        if (regex.test(lowerText)) {
            return CITY_COORDINATES[city];
        }
    }

    return null;
}
