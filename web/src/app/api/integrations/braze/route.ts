import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { attributes } = body;

        if (!attributes || !Array.isArray(attributes)) {
            return NextResponse.json(
                { message: 'Invalid payload: attributes array is required' },
                { status: 400 }
            );
        }

        const apiKey = process.env.BRAZE_API_KEY;
        const instanceUrl = process.env.BRAZE_INSTANCE_URL;

        // Mock Mode if no API Key provided
        if (!apiKey || !instanceUrl) {
            console.log("Mocking Braze Export:", attributes.length, "users");
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            return NextResponse.json({
                success: true,
                message: 'Mock Mode: Processed export successfully (API keys missing)'
            });
        }

        // Real Braze API Call
        const brazePayload = {
            api_key: apiKey,
            attributes: attributes
        };

        const response = await fetch(`${instanceUrl}/users/track`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(brazePayload),
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json(
                { message: data.message || 'Braze API error' },
                { status: response.status }
            );
        }

        return NextResponse.json({ success: true, message: 'Exported to Braze successfully' });

    } catch (error: any) {
        console.error("Braze API Error:", error);
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        );
    }
}
