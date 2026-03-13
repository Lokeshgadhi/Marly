import { NextResponse } from "next/server"
import { LLMFactory } from "@/lib/llm/factory"
import { LLMMessage } from "@/lib/llm/types"
import { KnowledgeEngine } from "@/lib/vector"
import { getMetrics } from "@/lib/knowledge/metrics"

// Snowflake mock schema – represents the connected data source
const SNOWFLAKE_SCHEMA_CONTEXT = `
Connected Database: Snowflake Production (xy12345.us-east-1 · COMPUTE_WH)
Status: READ-ONLY — No write operations permitted.

Available Tables:
  - CUSTOMERS (id, name, email, country, plan, lifetime_value, signup_date)
  - ORDERS (id, customer_id, total_amount, status, created_at, product_ids)
  - PRODUCTS (id, name, category, price, stock_qty, sku)
  - CAMPAIGNS (id, name, channel, budget, spend, impressions, clicks, conversions, start_date, end_date)
  - REVENUE_DAILY (date, revenue, orders_count, avg_order_value, new_customers)
`

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { messages, llmConfig } = body

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: "Messages array required" }, { status: 400 })
        }

        // Convert frontend messages to LLM messages (role + content only)
        const cleanMessages: LLMMessage[] = messages.map((m: any) => ({
            role: m.role,
            content: m.content
        }))

        const lastMessage = cleanMessages[cleanMessages.length - 1].content

        // 1. RAG: search for relevant schema context
        let ragContext: string[] = []
        try {
            const engine = new KnowledgeEngine({
                supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "https://mock.supabase.co",
                supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "mock-key"
            })
            ragContext = await engine.search(lastMessage)
        } catch {
            // Supabase not configured – fallback to Snowflake mock schema
        }

        const schemaContext = ragContext.length > 0 ? ragContext.join("\n") : SNOWFLAKE_SCHEMA_CONTEXT

        // 2. Retrieve Business Metrics Context (Semantic Knowledgebase)
        let metricsContext = ""
        try {
            const metrics = await getMetrics()
            metricsContext = metrics.map(m => `- **${m.name}**: ${m.description} (Logic: ${m.sqlLogic})`).join('\n')
        } catch (e) {
            console.warn("Metrics knowledgebase not available")
        }

        // 3. Construct System Prompt
        const systemPrompt = `You are MARLY, an AI Data Intelligence Assistant.

DATABASE CONTEXT:
${schemaContext}

${metricsContext ? `BUSINESS METRICS (Semantic Knowledge):
Use these definitions when asked about specific business logic:
${metricsContext}` : ""}

SECURITY CONSTRAINTS (ENFORCE STRICTLY):
- You have STRICT READ-ONLY access. NEVER generate or suggest INSERT, UPDATE, DELETE, DROP, ALTER, CREATE, TRUNCATE, or GRANT queries.
- If asked to write or modify data, politely decline and explain you are read-only.
- Only generate SELECT queries when needed.

RESPONSE FORMAT:
- Respond conversationally and helpfully.
- When the user asks for data that would benefit from a chart (sales, metrics, trends), respond with a JSON block like this:
\`\`\`json
{
  "content": "Your natural language explanation here.",
  "query": "SELECT SUM(revenue) FROM REVENUE_DAILY GROUP BY month",
  "visual": {
    "type": "bar",
    "title": "Chart Title",
    "xAxisKey": "column_name",
    "dataKey": "value_column",
    "data": [{"column_name": "Label", "value_column": 1234}]
  }
}
\`\`\`
- You MUST provide the read-only SQL query used to gather the data in the "query" field.
- For line charts use "type": "line". For pie charts use "type": "pie".
- If no visualization is needed, just reply with plain text.
- Always be concise and insightful.`

        const messagesWithContext: LLMMessage[] = [
            { role: "system", content: systemPrompt },
            ...cleanMessages
        ]

        const provider = LLMFactory.getProvider(llmConfig)

        // Check LLM availability
        const isAvailable = await provider.isAvailable()
        if (!isAvailable) {
            // Fall back to mock provider if Anthropic key missing
            const { MockLLMProvider } = await import("@/lib/llm/providers/mock")
            const mock = new MockLLMProvider()
            const mockResponse = await mock.chat(cleanMessages)
            return NextResponse.json(mockResponse)
        }

        const response = await provider.chat(messagesWithContext)
        return NextResponse.json(response)

    } catch (error: any) {
        console.error("Chat API Error:", error)

        // Graceful fallback to mock on any error
        try {
            const { MockLLMProvider } = await import("@/lib/llm/providers/mock")
            const mock = new MockLLMProvider()
            const body = await new Response(req.body).json().catch(() => ({}))
            const fallbackResponse = await mock.chat(body.messages || [])
            return NextResponse.json(fallbackResponse)
        } catch {
            return NextResponse.json({ error: "Internal Server Error: " + (error as Error).message }, { status: 500 })
        }
    }
}
