export interface BrazeUserAttributes {
    external_id?: string;
    email?: string;
    [key: string]: any;
}

export interface BrazeTrackPayload {
    attributes: BrazeUserAttributes[];
}

export async function exportToBraze(attributes: BrazeUserAttributes[]): Promise<{ success: boolean; message: string }> {
    try {
        const response = await fetch('/api/integrations/braze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ attributes }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to export to Braze');
        }

        return { success: true, message: 'Successfully exported to Braze' };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}
