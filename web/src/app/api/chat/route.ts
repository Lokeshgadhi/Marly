import { NextResponse } from "next/server"
import { LLMFactory } from "@/lib/llm/factory"
import { LLMMessage } from "@/lib/llm/types"
import { KnowledgeEngine } from "@/lib/vector"
import { getMetrics } from "@/lib/knowledge/metrics"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { messages } = body

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: "Messages array required" }, { status: 400 })
        }

        // Convert frontend messages to LLM messages
        // (Ensure we only send 'role' and 'content' to the LLM)
        const cleanMessages: LLMMessage[] = messages.map((m: any) => ({
            role: m.role,
            content: m.content
        }))

        // 1. Initialize Intelligence Components
        const engine = new KnowledgeEngine({
            supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
            supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        })

        const lastMessage = cleanMessages[cleanMessages.length - 1].content

        // 2. RAG Retrieval (Get relevant table schemas)
        const context = await engine.search(lastMessage)

        // 2.1 Retrieve Business Metrics Context (Semantic Knowledgebase)
        const metrics = await getMetrics()
        const metricsContext = metrics.map(m => `- **${m.name}**: ${m.description} (Logic: ${m.sqlLogic})`).join('\n')

        // 3. Construct System Prompt
        const systemPrompt = `You are MARLY, an AI Data Intelligence Assistant.

        CONTEXT from the database:
        ${context.join("\n")}

        BUSINESS METRICS (Semantic Knowledge):
        Use these definitions when asked about specific business logic:
        ${metricsContext}

        If the user asks for data visualization, return a JSON response with a 'visual' field containing chart configuration.
        Example for chart:
        {
          "content": "Here is the sales data...",
          "visual": { "type": "bar", "title": "Sales", "data": [...], "xAxisKey": "name", "dataKey": "value" }
        }
        `

        const messagesWithContext: LLMMessage[] = [
            { role: 'system', content: systemPrompt },
            ...cleanMessages
        ]

        const provider = LLMFactory.getProvider()

        // Check availability
        const isAvailable = await provider.isAvailable()
        if (!isAvailable) {
            return NextResponse.json({
                error: `LLM Provider '${provider.id}' is not available. Check your configuration or local server.`
            }, { status: 503 })
        }

        const response = await provider.chat(messagesWithContext)

        return NextResponse.json(response)

    } catch (error: unknown) {
        console.error("Chat API Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
