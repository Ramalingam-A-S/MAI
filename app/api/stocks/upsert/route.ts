import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Stock from '@/lib/models/Stock';
import { StockInput } from '@/lib/validators';

export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();
        const parse = StockInput.safeParse(body);

        if (!parse.success) {
            return NextResponse.json({ error: parse.error }, { status: 400 });
        }

        const data = parse.data;
        const stock = await Stock.findOneAndUpdate(
            { hospital_id: data.hospital_id, sku: data.sku },
            { $set: data },
            { upsert: true, new: true }
        );

        return NextResponse.json(stock);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
