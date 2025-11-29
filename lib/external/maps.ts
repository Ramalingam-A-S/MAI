export interface RouteInfo {
    distance_km: number;
    duration_mins: number;
    traffic_level: 'low' | 'medium' | 'high';
}

export async function getRouteInfo(origin: string, destination: string): Promise<RouteInfo> {
    // Placeholder for Google Maps / OSRM integration
    console.log(`Calculating route from ${origin} to ${destination}`);

    // Mock response
    return {
        distance_km: 5.2,
        duration_mins: 15,
        traffic_level: 'medium',
    };
}
