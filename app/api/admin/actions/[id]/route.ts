import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import AuditLog from '@/models/AuditLog';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await dbConnect();
        const { action } = await request.json(); // 'approve' | 'reject'
        const { id } = await params;

        const log = await AuditLog.findById(id);
        if (!log) {
            return NextResponse.json({ error: 'Log not found' }, { status: 404 });
        }

        if (action === 'approve') {
            log.status = 'executed';
            // In a real app, we would actually execute the action here again
            // ActionExecutor.execute(log.action_type, log.detail)
        } else {
            log.status = 'rejected';
        }

        await log.save();
        return NextResponse.json(log);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update action' }, { status: 500 });
    }
}
