import { runQuickCheck, QuickCheckInput } from '../lib/quickcheck';

const testCases: { name: string; input: QuickCheckInput; expectedRisk: string }[] = [
    {
        name: 'Low Risk Scenario',
        input: {
            beds_total: 100,
            beds_free: 80, // 20% full -> 8 points
            oxygen_cylinders: 100,
            ventilators: 20,
            doctors_on_shift: 10,
            nurses_on_shift: 20,
            incoming_emergencies: 2, // Low inflow -> 6 points
            aqi: 50, // 0 points
            festival: false,
        },
        // Score: 8 + 6 = 14 -> Low
        expectedRisk: 'low',
    },
    {
        name: 'High Risk Scenario',
        input: {
            beds_total: 100,
            beds_free: 15, // 85% full -> 34 points
            oxygen_cylinders: 20, // <50 -> 5 points
            ventilators: 5,
            doctors_on_shift: 5,
            nurses_on_shift: 10,
            incoming_emergencies: 15, // High inflow -> 30 points (capped)
            aqi: 250, // >200 -> 10 points
            festival: false,
        },
        // Score: 34 + 30 + 10 + 5 = 79 -> High
        expectedRisk: 'high',
    },
    {
        name: 'Critical Scenario',
        input: {
            beds_total: 100,
            beds_free: 2, // 98% full -> ~39 points
            oxygen_cylinders: 5, // Low oxygen -> +10 points
            ventilators: 0,
            doctors_on_shift: 2,
            nurses_on_shift: 5,
            incoming_emergencies: 20, // +30 points
            aqi: 350, // +20 points
            festival: true, // +10 points
        },
        // Score: 39 + 10 + 30 + 20 + 10 = 109 -> Capped at 100 -> Critical
        expectedRisk: 'critical',
    },
];

console.log('Running QuickCheck Tests...\n');

let passed = 0;
testCases.forEach((test) => {
    const result = runQuickCheck(test.input);
    console.log(`Test: ${test.name}`);
    console.log(`Input: Beds Free ${test.input.beds_free}/${test.input.beds_total}, Inflow ${test.input.incoming_emergencies}, AQI ${test.input.aqi}`);
    console.log(`Result: Risk=${result.risk}, Score=${result.trigger_score}`);

    if (result.risk === test.expectedRisk) {
        console.log('✅ PASS\n');
        passed++;
    } else {
        console.log(`❌ FAIL (Expected ${test.expectedRisk}, got ${result.risk})\n`);
    }
});

if (passed === testCases.length) {
    console.log('All tests passed!');
    process.exit(0);
} else {
    console.log(`${testCases.length - passed} tests failed.`);
    process.exit(1);
}
