import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Inventory from '@/models/Inventory';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await dbConnect();

        // For demo, we assume a single hospital context or fetch all for the dashboard
        // In a real app, this would filter by the logged-in user's hospital_id
        const inventory = await Inventory.find({}).sort({ category: 1, name: 1 });

        // If DB is empty (first run), return mock data
        if (!inventory || inventory.length === 0) {
            return NextResponse.json(getMockInventory());
        }

        return NextResponse.json(inventory);
    } catch (error) {
        console.error('Inventory API Error:', error);
        // Fallback to mock data if DB fails
        return NextResponse.json(getMockInventory());
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { action, itemId, amount } = body;

        if (action === 'request') {
            // Simulate sending a request to another hospital
            // In a real system, this would create a Request record
            return NextResponse.json({
                success: true,
                message: `Request for ${amount} units sent to nearby hospitals.`
            });
        }

        if (action === 'update') {
            await dbConnect();
            // Try to find and update in DB
            const updatedItem = await Inventory.findByIdAndUpdate(
                itemId,
                {
                    quantity: amount,
                    last_updated: new Date()
                },
                { new: true }
            );

            if (updatedItem) {
                return NextResponse.json({ success: true, item: updatedItem });
            } else {
                // Handle mock data update simulation if DB is empty/mocked
                // In a real app with mock data, we can't persist, but we return success
                return NextResponse.json({ success: true, message: 'Mock update successful' });
            }
        }

        return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}

function getMockInventory() {
    return [
        // Medicines
        { _id: '1', category: 'medicine', name: 'Remdesivir', quantity: 45, unit: 'vials', threshold: 50, last_updated: new Date() },
        { _id: '2', category: 'medicine', name: 'Dexamethasone', quantity: 120, unit: 'strips', threshold: 30, last_updated: new Date() },
        { _id: '3', category: 'medicine', name: 'Paracetamol IV', quantity: 8, unit: 'bottles', threshold: 20, last_updated: new Date() }, // Low
        { _id: '4', category: 'medicine', name: 'Azithromycin', quantity: 200, unit: 'strips', threshold: 50, last_updated: new Date() },

        // Blood Bank
        { _id: '5', category: 'blood', name: 'O+ Blood', quantity: 12, unit: 'units', threshold: 15, last_updated: new Date() }, // Low
        { _id: '6', category: 'blood', name: 'A+ Blood', quantity: 25, unit: 'units', threshold: 10, last_updated: new Date() },
        { _id: '7', category: 'blood', name: 'B- Blood', quantity: 2, unit: 'units', threshold: 5, last_updated: new Date() }, // Critical
        { _id: '8', category: 'blood', name: 'AB+ Plasma', quantity: 8, unit: 'units', threshold: 10, last_updated: new Date() }, // Low
    ];
}
