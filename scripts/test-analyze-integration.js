const axios = require('axios');

// Mock Gemini Response
const MOCK_GEMINI_RESPONSE = {
    analysis: {
        risk_level: 'critical',
        reasoning: 'Mocked Gemini Reasoning: Critical load detected.',
        confidence: 0.99
    },
    simulated_outcomes: ['Outcome A', 'Outcome B'],
    steps: [
        {
            id: 'step_1',
            action_type: 'send_alert',
            detail: 'Mock Alert',
            priority: 'critical',
            confidence: 0.99,
            requires_approval: true
        }
    ]
};

// We can't easily mock the server-side import of Gemini in an integration test running against a real server
// unless we use a library like 'nock' to intercept the HTTP calls made BY the server.
// However, setting up nock for the server process from this client script is complex.
// Instead, we will test the API's behavior when we send a specific flag or just verify the structure.

// For this "Integration Test", we will verify that the API accepts our payload and returns a valid structure,
// regardless of whether it used Gemini or Fallback (since we can't guarantee Gemini key is present/working in this env).

async function testAnalyzeAPI() {
    console.log('🧪 Testing /api/analyze Integration...');

    const payload = {
        beds_total: 100,
        beds_free: 50,
        oxygen_cylinders: 50,
        ventilators: 10,
        doctors_on_shift: 10,
        nurses_on_shift: 20,
        incoming_emergencies: 5,
        aqi: 50,
        festival: false
    };

    try {
        const res = await axios.post('http://localhost:3000/api/analyze', payload);

        console.log(`Status: ${res.status}`);

        if (res.status === 200 && res.data.risk_level) {
            console.log('PASS: API returned valid analysis.');
            console.log(`Risk: ${res.data.risk_level}`);
            console.log(`Source: ${res.data.is_fallback ? 'Fallback' : 'AI'}`);
        } else {
            console.error('FAIL: Invalid response structure.', res.data);
        }

    } catch (error) {
        console.error('FAIL: API Request failed.', error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log('⚠️  Server is not running. Please start the server (npm run dev) before running this test.');
        }
    }
}

testAnalyzeAPI();
