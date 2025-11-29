const axios = require('axios');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:3001/api/analyze';
const DEMO_FILES = ['demo_low.json', 'demo_med.json', 'demo_high.json'];

async function runDemo() {
    console.log('🚀 Starting MedCentric AI Demo Sequence...\n');

    for (const file of DEMO_FILES) {
        const filePath = path.join(__dirname, '..', file);
        if (!fs.existsSync(filePath)) {
            console.error(`❌ File not found: ${file}`);
            continue;
        }

        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        console.log(`\n--- Processing ${file} ---`);
        console.log(`Scenario: ${data.news_summary}`);
        console.log(`Beds Free: ${data.beds_free}/${data.beds_total}`);

        try {
            console.log('Sending request to /api/analyze...');
            const start = Date.now();
            const response = await axios.post(API_URL, data);
            const duration = Date.now() - start;

            console.log(`✅ Response received in ${duration}ms`);
            console.log(`Risk Level: ${response.data.risk_level.toUpperCase()}`);
            console.log(`Confidence: ${(response.data.confidence_score * 100).toFixed(1)}%`);

            if (response.data.is_fallback) {
                console.log('⚠️  Result generated via Fallback (QuickCheck)');
                console.log(`Reason: ${response.data.reasoning}`);
            } else {
                console.log('🤖 Result generated via Agentic AI');
                if (response.data.agent_plan) {
                    console.log(`Plan Steps: ${response.data.agent_plan.steps.length}`);
                    response.data.agent_plan.steps.forEach(step => {
                        console.log(`  - [${step.priority}] ${step.action_type}: ${step.detail}`);
                    });
                }
            }

        } catch (error) {
            console.error(`❌ Request failed: ${error.message}`);
            if (error.response) {
                console.error('Status:', error.response.status);
                console.error('Data:', error.response.data);
            }
        }

        // Wait a bit between requests
        await new Promise(resolve => setTimeout(resolve, 2000));
    }

    console.log('\n✨ Demo Sequence Complete');
}

runDemo();
