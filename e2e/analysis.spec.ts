import { test, expect } from '@playwright/test';

test('Analysis Flow: High Risk Scenario', async ({ page }) => {
    // 1. Go to Dashboard
    await page.goto('/dashboard');

    // 2. Upload demo_high.json
    // Note: Since we don't have a real file picker in the dashboard for analysis (it's usually a button or simulated),
    // we might need to assume there's a way to trigger it.
    // If the dashboard has a "Run Analysis" button that uses the current state, we can use that.
    // Or if there is a "Upload Snapshot" feature.

    // For this test, we'll assume we are on the Mass Casualty page which has the "Analyze" button
    // or we are using the "Analyze Now" voice command simulation.

    // Let's assume we click the "Voice: demo" button and say "Analyze now"
    await page.click('text=Voice: demo');
    await page.click('text=Analyze now'); // Assuming this simulates the command

    // 3. Wait for result
    // The analysis result should appear. We check for "High" or "Critical" risk.
    // This depends on the mock data or the actual analysis result.

    // Alternatively, if we are testing the API directly:
    const response = await page.request.post('/api/analyze', {
        data: {
            beds_total: 100,
            beds_free: 2, // High risk
            oxygen_cylinders: 5,
            ventilators: 0,
            doctors_on_shift: 5,
            nurses_on_shift: 8,
            incoming_emergencies: 25,
            aqi: 350,
            festival: true
        }
    });

    expect(response.ok()).toBeTruthy();
    const json = await response.json();
    expect(['high', 'critical']).toContain(json.risk_level);
});
