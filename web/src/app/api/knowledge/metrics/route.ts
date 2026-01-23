import { NextResponse } from 'next/server';
import { getMetrics } from '@/lib/knowledge/metrics';

export async function GET() {
    try {
        const metrics = await getMetrics();
        return NextResponse.json({ success: true, data: metrics });
    } catch (error) {
        return NextResponse.json(
            { success: false, message: 'Failed to fetch metrics' },
            { status: 500 }
        );
    }
}
