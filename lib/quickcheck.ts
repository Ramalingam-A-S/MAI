export interface QuickCheckInput {
    beds_total: number;
    beds_free: number;
    oxygen_cylinders: number;
    ventilators: number;
    doctors_on_shift: number;
    nurses_on_shift: number;
    incoming_emergencies: number; // per hour
    aqi: number;
    festival: boolean;
}

export interface QuickCheckResult {
    risk: 'low' | 'medium' | 'high' | 'critical';
    capacity_ratio: number;
    predicted_additional_patients_6h: number;
    trigger_score: number;
    recommended_quick_action: string;
    confidence: number;
}

export function runQuickCheck(input: QuickCheckInput): QuickCheckResult {
    // 1. Calculate Capacity Ratio
    const beds_occupied = input.beds_total - input.beds_free;
    const capacity_ratio = input.beds_total > 0 ? beds_occupied / input.beds_total : 1;

    // 2. Calculate Trigger Score (0-100)
    let score = 0;

    // Base load factor (0-40 points)
    score += capacity_ratio * 40;

    // Incoming rate factor (0-30 points)
    // Assume 10/hr is "high" for a standard hospital
    const incoming_score = Math.min(input.incoming_emergencies * 3, 30);
    score += incoming_score;

    // AQI factor (0-20 points)
    if (input.aqi > 300) score += 20;
    else if (input.aqi > 200) score += 10;
    else if (input.aqi > 100) score += 5;

    // Resource shortage factor (0-10 points)
    if (input.oxygen_cylinders < 10) score += 10;
    else if (input.oxygen_cylinders < 50) score += 5;

    // Festival factor
    if (input.festival) score += 10; // Extra risk

    // Cap score at 100
    score = Math.min(score, 100);

    // 3. Determine Risk Level
    let risk: QuickCheckResult['risk'] = 'low';
    if (score >= 80) risk = 'critical';
    else if (score >= 60) risk = 'high';
    else if (score >= 40) risk = 'medium';

    // 4. Predict Additional Patients (6h)
    // Base: incoming * 6
    // Multipliers: AQI (1.2x if >200), Festival (1.5x)
    let multiplier = 1.0;
    if (input.aqi > 200) multiplier += 0.2;
    if (input.festival) multiplier += 0.5;

    const predicted_additional_patients_6h = Math.round(input.incoming_emergencies * 6 * multiplier);

    // 5. Recommendation
    let recommendation = 'Monitor situation.';
    if (risk === 'critical') {
        recommendation = 'ACTIVATE MASS CASUALTY PROTOCOL. Request diversion.';
    } else if (risk === 'high') {
        recommendation = 'Prepare overflow beds. Call in off-duty staff.';
    } else if (risk === 'medium') {
        recommendation = 'Check oxygen supplies. Alert standby staff.';
    }

    return {
        risk,
        capacity_ratio,
        predicted_additional_patients_6h,
        trigger_score: score,
        recommended_quick_action: recommendation,
        confidence: 1.0, // Deterministic logic is always 100% confident in its math
    };
}
