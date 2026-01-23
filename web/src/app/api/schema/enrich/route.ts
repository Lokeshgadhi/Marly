import { NextResponse } from 'next/server';
import { enrichSchema } from '@/lib/data/enrich';
import { MOCK_SCHEMA_DEFINITIONS } from '@/lib/data/introspect';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // In a real scenario, we might receive specific tables to enrich, 
        // or trigger introspection if no body is provided.
        // For this demo, we'll default to enriching the mock schema.

        let schemaToEnrich = MOCK_SCHEMA_DEFINITIONS;

        if (body.schema) {
            schemaToEnrich = body.schema;
        }

        const enrichedSchema = await enrichSchema(schemaToEnrich);

        return NextResponse.json({
            success: true,
            data: enrichedSchema
        });

    } catch (error: any) {
        console.error("Enrich API Error:", error);
        return NextResponse.json(
            { message: 'Internal server error processing schema enrichment' },
            { status: 500 }
        );
    }
}
