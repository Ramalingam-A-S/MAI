import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import { QuickCheckInput } from '../quickcheck';
import { z } from 'zod';
import { Sentry } from '../monitoring';

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// ... (Zod Schemas remain same) ...
export const AgentStepSchema = z.object({
  id: z.string(),
  action_type: z.enum(['send_alert', 'divert_traffic', 'allocate_resources', 'log_info']),
  detail: z.string(),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  confidence: z.number().min(0).max(1),
  requires_approval: z.boolean(),
});

export const AgentPlanSchema = z.object({
  analysis: z.object({
    risk_level: z.enum(['low', 'medium', 'high', 'critical']),
    reasoning: z.string(),
    confidence: z.number().min(0).max(1),
  }),
  simulated_outcomes: z.array(z.string()),
  steps: z.array(AgentStepSchema),
});

export type AgentStep = z.infer<typeof AgentStepSchema>;
export type AgentPlan = z.infer<typeof AgentPlanSchema>;

export interface GeminiAnalysisResult {
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  predicted_additional_patients_6h: number;
  recommended_actions: string[];
  alert_message?: string;
  confidence_score: number;
  reasoning: string;
  agent_plan?: AgentPlan;
}

export async function analyzeSnapshot(input: QuickCheckInput): Promise<GeminiAnalysisResult | null> {
  if (!genAI) {
    console.warn('Gemini API Key not configured.');
    Sentry.captureMessage('Gemini API Key missing', 'warning');
    return null;
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `
      You are an expert autonomous medical resource coordinator AI. Analyze the following hospital status snapshot and create a detailed action plan.
      
      Snapshot Data:
      - Total Beds: ${input.beds_total}
      - Free Beds: ${input.beds_free}
      - Oxygen Cylinders: ${input.oxygen_cylinders}
      - Ventilators: ${input.ventilators}
      - Staff: ${input.doctors_on_shift} Doctors, ${input.nurses_on_shift} Nurses
      - Incoming Emergencies (per hour): ${input.incoming_emergencies}
      - AQI: ${input.aqi}
      - Festival/Event: ${input.festival ? 'Yes' : 'No'}

      Task:
      1. Analyze the risk and provide reasoning.
      2. Simulate 3 potential outcomes if no action is taken.
      3. Create a list of specific, actionable steps (AgentSteps).
      4. Assign a priority and confidence score to each step.
      5. Determine if a step requires human approval (Critical/High priority or low confidence < 0.9).

      Output strictly valid JSON matching this schema:
      {
        "analysis": {
          "risk_level": "low" | "medium" | "high" | "critical",
          "reasoning": "string",
          "confidence": number (0-1)
        },
        "simulated_outcomes": ["outcome 1", "outcome 2", "outcome 3"],
        "steps": [
          {
            "id": "step_1",
            "action_type": "send_alert" | "divert_traffic" | "allocate_resources" | "log_info",
            "detail": "string",
            "priority": "low" | "medium" | "high" | "critical",
            "confidence": number (0-1),
            "requires_approval": boolean
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    let rawJson;
    try {
      rawJson = JSON.parse(text);
    } catch (e) {
      console.error('Gemini returned invalid JSON:', text);
      Sentry.captureException(e, { context: 'JSON Parse Error', text });
      return null;
    }

    const validation = AgentPlanSchema.safeParse(rawJson);

    if (!validation.success) {
      console.error('Gemini response failed Zod validation:', validation.error);
      Sentry.captureException(validation.error, { context: 'Zod Validation Error' });
      return null;
    }

    const plan = validation.data;
    Sentry.captureEvent('AI Analysis Success', { risk: plan.analysis.risk_level });

    return {
      risk_level: plan.analysis.risk_level,
      predicted_additional_patients_6h: 0,
      recommended_actions: plan.steps.map(s => s.detail),
      confidence_score: plan.analysis.confidence,
      reasoning: plan.analysis.reasoning,
      agent_plan: plan
    };

  } catch (error) {
    console.error('Gemini Analysis Failed:', error);
    Sentry.captureException(error, { context: 'Gemini API Call' });
    return null;
  }
}
