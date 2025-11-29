import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Stock from '@/lib/models/Stock';
import StockTransaction from '@/lib/models/StockTransaction';
import { TransactionInput } from '@/lib/validators';
import { checkStockLevel } from '@/lib/worker/stockWorker';

export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();
        const parse = TransactionInput.safeParse(body);

        if (!parse.success) {
            return NextResponse.json({ error: parse.error }, { status: 400 });
        }

        const { hospital_id, sku, change, reason, user_id } = parse.data;

        // 1. Update Stock
        const stock = await Stock.findOneAndUpdate(
            { hospital_id, sku },
            { $inc: { quantity: change } },
            { new: true }
        );

        if (!stock) {
            return NextResponse.json({ error: 'Stock item not found' }, { status: 404 });
        }

        // 2. Record Transaction
        await StockTransaction.create({
            hospital_id,
            sku,
            change,
            reason,
            user_id
        });

        // 3. Trigger Low Stock Check (Async)
        // Fire and forget execution
        checkStockLevel({ hospital_id, sku }).catch(err => console.error('Worker failed', err));

        return NextResponse.json(stock);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
