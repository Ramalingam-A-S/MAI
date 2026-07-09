export interface Hospital {
    id: string;
    name: string;
    lat: number;
    lng: number;
    beds_free: number;
    risk: 'low' | 'medium' | 'high';
    city: string;
}

const HOSPITALS: Hospital[] = [
    // Delhi
    { id: 'del-1', name: 'AIIMS Delhi', lat: 28.5659, lng: 77.2111, beds_free: 15, risk: 'high', city: 'Delhi' },
    { id: 'del-2', name: 'Safdarjung Hospital', lat: 28.5680, lng: 77.2058, beds_free: 42, risk: 'medium', city: 'Delhi' },
    { id: 'del-3', name: 'Max Super Speciality Hospital', lat: 28.5268, lng: 77.2124, beds_free: 8, risk: 'low', city: 'Delhi' },
    { id: 'del-4', name: 'Apollo Hospital', lat: 28.5398, lng: 77.2834, beds_free: 25, risk: 'medium', city: 'Delhi' },

    // Mumbai
    { id: 'mum-1', name: 'Lilavati Hospital', lat: 19.0514, lng: 72.8298, beds_free: 12, risk: 'high', city: 'Mumbai' },
    { id: 'mum-2', name: 'Kokilaben Dhirubhai Ambani Hospital', lat: 19.1316, lng: 72.8247, beds_free: 35, risk: 'low', city: 'Mumbai' },
    { id: 'mum-3', name: 'Tata Memorial Hospital', lat: 19.0044, lng: 72.8419, beds_free: 5, risk: 'high', city: 'Mumbai' },

    // Bangalore
    { id: 'blr-1', name: 'Manipal Hospital', lat: 12.9592, lng: 77.6474, beds_free: 20, risk: 'medium', city: 'Bangalore' },
    { id: 'blr-2', name: 'Narayana Health City', lat: 12.8267, lng: 77.6938, beds_free: 55, risk: 'low', city: 'Bangalore' },

    // Chennai
    { id: 'chn-1', name: 'Apollo Main Hospital', lat: 13.0634, lng: 80.2555, beds_free: 18, risk: 'medium', city: 'Chennai' },
    { id: 'chn-2', name: 'Christian Medical College', lat: 12.9250, lng: 79.1333, beds_free: 10, risk: 'high', city: 'Chennai' }, // Vellore actually, but close enough for demo

    // Ahmedabad
    { id: 'ahm-1', name: 'Sterling Hospital', lat: 23.0500, lng: 72.5200, beds_free: 30, risk: 'low', city: 'Ahmedabad' },
    { id: 'ahm-2', name: 'Civil Hospital', lat: 23.0550, lng: 72.6000, beds_free: 5, risk: 'high', city: 'Ahmedabad' },

    // Sri Lanka (Colombo)
    { id: 'cmb-1', name: 'National Hospital of Sri Lanka', lat: 6.9186, lng: 79.8687, beds_free: 40, risk: 'high', city: 'Colombo' },
    { id: 'cmb-2', name: 'Asiri Surgical Hospital', lat: 6.8961, lng: 79.8754, beds_free: 22, risk: 'medium', city: 'Colombo' },
];

function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number) {
    return deg * (Math.PI / 180);
}

export function getNearbyHospitals(lat: number, lng: number, radiusKm: number = 50): Hospital[] {
    return HOSPITALS.filter(hospital => {
        const distance = getDistanceFromLatLonInKm(lat, lng, hospital.lat, hospital.lng);
        return distance <= radiusKm;
    });
}
