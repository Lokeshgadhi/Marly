import { BrazeUserAttributes, BrazeTrackPayload } from "./brazeSchema"

/**
 * Converts internal application user records into the format required 
 * for the Braze User Track API (application/json).
 */
export function exportToBrazeJSON(records: any[]): BrazeTrackPayload {
    const attributes = records.map(record => {
        const attr: BrazeUserAttributes = {
            external_id: String(record.id || record.external_id || record.uuid),
            email: record.email,
        }

        if (record.name || record.first_name) {
            const nameParts = (record.name || '').split(' ')
            attr.first_name = record.first_name || nameParts[0]
            attr.last_name = record.last_name || nameParts.slice(1).join(' ')
        }

        if (record.phone) attr.phone = record.phone
        if (record.country) attr.country = record.country

        // Any remaining fields go to custom_attributes
        const standardKeys = ['id', 'uuid', 'external_id', 'email', 'name', 'first_name', 'last_name', 'phone', 'country']
        const custom: Record<string, any> = {}
        
        for (const [key, value] of Object.entries(record)) {
            if (!standardKeys.includes(key)) {
                custom[key] = value
            }
        }

        if (Object.keys(custom).length > 0) {
            attr.custom_attributes = custom
        }

        return attr
    })

    return { attributes }
}

/**
 * Converts internal application user records into a flat CSV format 
 * suitable for the Braze Dashboard CSV Import tool.
 */
export function exportToBrazeCSV(records: any[]): string {
    if (records.length === 0) return ""

    // Braze CSV requires external_id as the primary identifier
    const trackApiData = exportToBrazeJSON(records)
    const attributes = trackApiData.attributes || []

    // Collect all possible keys, prioritizing standard ones
    const standardKeys = ['external_id', 'email', 'first_name', 'last_name', 'phone', 'country']
    const customKeys = new Set<string>()

    attributes.forEach(attr => {
        if (attr.custom_attributes) {
            Object.keys(attr.custom_attributes).forEach(k => customKeys.add(k))
        }
    })

    const headers = [...standardKeys, ...Array.from(customKeys)]

    // Build CSV rows
    const rows = attributes.map(attr => {
        const row = headers.map(header => {
            let val
            if (standardKeys.includes(header)) {
                val = (attr as any)[header]
            } else if (attr.custom_attributes) {
                val = attr.custom_attributes[header]
            }

            // Escape CSV values
            if (val === null || val === undefined) return ""
            const strVal = String(val)
            if (strVal.includes(',') || strVal.includes('"') || strVal.includes('\n')) {
                return `"${strVal.replace(/"/g, '""')}"`
            }
            return strVal
        })
        return row.join(',')
    })

    return [headers.join(','), ...rows].join('\n')
}
