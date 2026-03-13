import { LLMMessage, LLMProvider, LLMResponse } from "../types"

export class MockLLMProvider implements LLMProvider {
    id = "mock"

    async isAvailable(): Promise<boolean> {
        return true
    }

    async chat(messages: LLMMessage[]): Promise<LLMResponse> {
        // Simulate thinking delay
        await new Promise(resolve => setTimeout(resolve, 900))

        const lastUserMessage = messages.filter(m => m.role === "user").pop()?.content?.toLowerCase() || ""

        // Revenue / Sales queries → chart response
        if (lastUserMessage.includes("revenue") || lastUserMessage.includes("sales") || lastUserMessage.includes("monthly")) {
            return {
                content: "Here's your monthly revenue breakdown from the REVENUE_DAILY table. October saw the peak at **$142K**, driven by Q4 seasonal demand.",
                query: "SELECT \n  DATE_TRUNC('month', date) as month, \n  SUM(revenue) as revenue \nFROM REVENUE_DAILY \nWHERE date >= DATEADD('month', -6, CURRENT_DATE()) \nGROUP BY month \nORDER BY month ASC;",
                visual: {
                    title: "Monthly Revenue — Snowflake (REVENUE_DAILY)",
                    type: "bar",
                    xAxisKey: "month",
                    dataKey: "revenue",
                    data: [
                        { month: "Jul", revenue: 98400 },
                        { month: "Aug", revenue: 110200 },
                        { month: "Sep", revenue: 128700 },
                        { month: "Oct", revenue: 142100 },
                        { month: "Nov", revenue: 131500 },
                        { month: "Dec", revenue: 139800 },
                    ]
                },
                usage: { input_tokens: 45, output_tokens: 120 }
            }
        }

        // Customer queries
        if (lastUserMessage.includes("customer") || lastUserMessage.includes("lifetime") || lastUserMessage.includes("top")) {
            return {
                content: "Here are the top 5 customers by lifetime value from the **CUSTOMERS** table. Customer #1042 — Apex Corp — leads with $89,200 LTV across 43 orders.",
                query: "SELECT \n  name, \n  lifetime_value as ltv \nFROM CUSTOMERS \nORDER BY lifetime_value DESC \nLIMIT 5;",
                visual: {
                    title: "Top Customers by Lifetime Value (CUSTOMERS)",
                    type: "bar",
                    xAxisKey: "name",
                    dataKey: "ltv",
                    data: [
                        { name: "Apex Corp", ltv: 89200 },
                        { name: "NovaTech", ltv: 74500 },
                        { name: "BlueSky Ltd", ltv: 61000 },
                        { name: "GreenPeak", ltv: 53200 },
                        { name: "Orbis Inc", ltv: 48900 },
                    ]
                },
                usage: { input_tokens: 40, output_tokens: 110 }
            }
        }

        // Campaign queries
        if (lastUserMessage.includes("campaign") || lastUserMessage.includes("marketing") || lastUserMessage.includes("ads")) {
            return {
                content: "Looking at the **CAMPAIGNS** table, your Google Ads campaign has the highest conversion rate at 4.2%, while Instagram campaigns drive the most impressions but lower conversions.",
                query: "SELECT \n  channel, \n  SUM(conversions) as conversions \nFROM CAMPAIGNS \nWHERE start_date >= '2023-01-01' \nGROUP BY channel \nORDER BY conversions DESC;",
                visual: {
                    title: "Campaign Conversions by Channel (CAMPAIGNS)",
                    type: "bar",
                    xAxisKey: "channel",
                    dataKey: "conversions",
                    data: [
                        { channel: "Google Ads", conversions: 1420 },
                        { channel: "Instagram", conversions: 890 },
                        { channel: "LinkedIn", conversions: 640 },
                        { channel: "Facebook", conversions: 580 },
                        { channel: "Email", conversions: 1100 },
                    ]
                },
                usage: { input_tokens: 42, output_tokens: 115 }
            }
        }

        // Product queries
        if (lastUserMessage.includes("product") || lastUserMessage.includes("catalog") || lastUserMessage.includes("inventory")) {
            return {
                content: "From the **PRODUCTS** table, your top sellers are in the Electronics and Apparel categories. Product SKU-0042 (Wireless Earbuds) is your fastest-moving item with 2,341 units sold.",
                query: "SELECT \n  p.category, \n  SUM(p.price) as total_sales \nFROM PRODUCTS p \nJOIN ORDERS o ON p.id = ANY(o.product_ids) \nGROUP BY p.category \nORDER BY total_sales DESC;",
                usage: { input_tokens: 38, output_tokens: 95 }
            }
        }

        // Order queries
        if (lastUserMessage.includes("order") || lastUserMessage.includes("transaction") || lastUserMessage.includes("purchase")) {
            return {
                content: "Based on the **ORDERS** table, you've processed **45,021 orders** total. The average order value is **$98.40**. Order completion rate stands at 94.2%.",
                query: "SELECT \n  COUNT(*) as total_orders, \n  AVG(total_amount) as aov, \n  (COUNT(CASE WHEN status = 'completed' THEN 1 END) * 100.0 / COUNT(*)) as completion_rate \nFROM ORDERS;",
                usage: { input_tokens: 35, output_tokens: 90 }
            }
        }

        // Write operation blocks
        const writeKeywords = ["insert", "update", "delete", "drop", "create", "alter", "write", "add a row", "modify", "remove"]
        if (writeKeywords.some(k => lastUserMessage.includes(k))) {
            return {
                content: "I'm sorry, but I have **strict read-only access** to your Snowflake warehouse. I cannot perform any write, update, or delete operations. I can only help you query and analyze your existing data.\n\nIs there something you'd like me to look up or analyze instead?",
                usage: { input_tokens: 30, output_tokens: 75 }
            }
        }

        // Default helpful response
        return {
            content: "I'm MARLY, connected to your **Snowflake Production** warehouse (mock mode).\n\nI have access to these tables:\n• **CUSTOMERS** — 15,420 records\n• **ORDERS** — 45,021 records\n• **PRODUCTS** — 843 records\n• **CAMPAIGNS** — 12 records\n• **REVENUE_DAILY** — 365 records\n\nTry asking me about revenue trends, top customers, product performance, or campaign analytics!",
            query: "SHOW TABLES IN SCHEMA PUBLIC;",
            usage: { input_tokens: 25, output_tokens: 80 }
        }
    }
}
