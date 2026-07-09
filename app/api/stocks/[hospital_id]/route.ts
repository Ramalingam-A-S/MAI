import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Stock from '@/lib/models/Stock';

export async function GET(request: Request, { params }: { params: Promise<{ hospital_id: string }> }) {
    try {
        await dbConnect();
        const { hospital_id } = await params;
        const stocks = await Stock.find({ hospital_id }).sort({ name: 1 });
        return NextResponse.json(stocks);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
