import { NextResponse } from 'next/server';
import { runQuickCheck, QuickCheckInput } from '@/lib/quickcheck';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Basic validation (can be enhanced with Zod)
        if (typeof body.beds_total !== 'number' || typeof body.incoming_emergencies !== 'number') {
            return NextResponse.json(
                { error: 'Invalid input: beds_total and incoming_emergencies are required numbers' },
                { status: 400 }
            );
        }

        const input: QuickCheckInput = {
            beds_total: body.beds_total,
            beds_free: body.beds_free || 0,
            oxygen_cylinders: body.oxygen_cylinders || 0,
            ventilators: body.ventilators || 0,
            doctors_on_shift: body.doctors_on_shift || 0,
            nurses_on_shift: body.nurses_on_shift || 0,
            incoming_emergencies: body.incoming_emergencies || 0,
            aqi: body.aqi || 0,
            festival: body.festival || false,
        };

        const result = runQuickCheck(input);

        return NextResponse.json(result);
    } catch (error) {
        console.error('QuickCheck Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
