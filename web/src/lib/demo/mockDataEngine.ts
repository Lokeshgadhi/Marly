import { KnowledgeEngine as OriginalEngine } from "../vector"

/**
 * A completely local, in-memory data engine that mimics the behavior of 
 * the real KnowledgeEngine for demo purposes when no database is connected.
 */
export class MockDataEngine {
    
    /**
     * Simulates searching the vector database by matching keywords against
     * our hardcoded mock schema context.
     */
    async search(query: string): Promise<string[]> {
        console.log(`[MockDataEngine] Local offline search for: "${query}"`)
        
        // Simulate network latency for realism
        await new Promise(resolve => setTimeout(resolve, 300))

        const q = query.toLowerCase()
        let context = ""

        if (q.includes("revenue") || q.includes("sales")) {
            context = `
Table context found for REVENUE_DAILY:
Contains daily aggregation of revenue, total orders, average order value, and new customer counts.
Primary key: date (DATE)
Other columns: revenue (DECIMAL), orders_count (INT), avg_order_value (DECIMAL)
            `
        } else if (q.includes("customer") || q.includes("user")) {
            context = `
Table context found for CUSTOMERS:
Contains all registered customers and their LTV.
Columns: id (VARCHAR), name (VARCHAR), email (VARCHAR), country (VARCHAR), plan (VARCHAR), lifetime_value (DECIMAL)
            `
        } else if (q.includes("campaign") || q.includes("marketing")) {
            context = `
Table context found for CAMPAIGNS:
Contains all ad campaigns exported from Braze/Google Ads.
Columns: id, name, channel, spend, conversions, impressions
            `
        } else {
            // Default context
            context = "Connected Tables: CUSTOMERS, ORDERS, PRODUCTS, CAMPAIGNS, REVENUE_DAILY. You have strict read-only access."
        }

        return [context.trim()]
    }

}
