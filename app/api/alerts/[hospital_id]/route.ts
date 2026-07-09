import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Alert from '@/lib/models/Alert';

export async function GET(request: Request, { params }: { params: Promise<{ hospital_id: string }> }) {
    try {
        await dbConnect();
        const { hospital_id } = await params;
        const alerts = await Alert.find({ hospital_id, handled: false }).sort({ createdAt: -1 });
        return NextResponse.json(alerts);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
