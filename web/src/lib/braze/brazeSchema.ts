// Braze User Track API Schema Definition

export interface BrazeUserAttributes {
    external_id?: string
    user_alias?: {
        alias_name: string
        alias_label: string
    }
    email?: string
    first_name?: string
    last_name?: string
    phone?: string
    country?: string
    language?: string
    dob?: string                // YYYY-MM-DD
    gender?: 'M' | 'F' | 'O' | 'N' | 'P'
    email_subscribe?: 'opted_in' | 'unsubscribed' | 'subscribed'
    push_subscribe?: 'opted_in' | 'unsubscribed' | 'subscribed'
    custom_attributes?: Record<string, any>
}

export interface BrazeEvent {
    external_id?: string
    user_alias?: {
        alias_name: string
        alias_label: string
    }
    app_id?: string
    name: string
    time: string                // ISO 8601
    properties?: Record<string, any>
}

export interface BrazeTrackPayload {
    attributes?: BrazeUserAttributes[]
    events?: BrazeEvent[]
    purchases?: any[]
}

/**
 * Validates if an uploaded JSON file matches a valid Braze export format.
 * Checks for array of users or a track payload object.
 */
export function validateBrazeExport(data: any): boolean {
    if (!data) return false

    // Support direct array of user objects
    if (Array.isArray(data)) {
        return data.length > 0 && ('external_id' in data[0] || 'email' in data[0] || 'user_alias' in data[0])
    }

    // Support standard Braze Track API format
    if (typeof data === 'object') {
        const hasAttributes = Array.isArray(data.attributes) && data.attributes.length > 0
        const hasEvents = Array.isArray(data.events) && data.events.length > 0
        return hasAttributes || hasEvents
    }

    return false
}
