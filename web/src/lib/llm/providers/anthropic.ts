import { LLMMessage, LLMProvider, LLMResponse } from "../types"

export class AnthropicProvider implements LLMProvider {
    id = "anthropic"
    private apiKey: string
    private model: string

    constructor(apiKey?: string, model?: string) {
        this.apiKey = apiKey || process.env.ANTHROPIC_API_KEY || ""
        this.model = model || "claude-3-5-sonnet-20241022"
    }

    async isAvailable(): Promise<boolean> {
        return this.apiKey.length > 0
    }

    async chat(messages: LLMMessage[]): Promise<LLMResponse> {
        if (!this.apiKey) {
            throw new Error("Anthropic API key not configured")
        }

        // Separate system messages from conversation
        const systemMessages = messages.filter(m => m.role === "system")
        const conversationMessages = messages.filter(m => m.role !== "system")

        const systemContent = systemMessages.map(m => m.content).join("\n\n")

        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": this.apiKey,
                "anthropic-version": "2023-06-01",
            },
            body: JSON.stringify({
                model: this.model,
                max_tokens: 2048,
                system: systemContent || undefined,
                messages: conversationMessages.map(m => ({
                    role: m.role as "user" | "assistant",
                    content: m.content,
                })),
            }),
        })

        if (!response.ok) {
            const errorBody = await response.text()
            throw new Error(`Anthropic API error: ${response.status} ${errorBody}`)
        }

        const data = await response.json()

        let content = data.content?.[0]?.text || ""
        let visual: any = undefined
        let query: string | undefined = undefined

        // Try to extract JSON visual data if present
        const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/)
        if (jsonMatch) {
            try {
                const parsed = JSON.parse(jsonMatch[1])
                if (parsed.visual) {
                    visual = parsed.visual
                }
                if (parsed.query) {
                    query = parsed.query
                }
                if (parsed.content) {
                    content = parsed.content
                } else {
                    content = content.replace(jsonMatch[0], "").trim()
                }
            } catch {
                // Not valid JSON, keep as text
            }
        }

        // Try to parse if the whole response is JSON
        try {
            const parsed = JSON.parse(content)
            if (parsed.content) {
                if (parsed.visual) visual = parsed.visual
                if (parsed.query) query = parsed.query
                content = parsed.content
            }
        } catch {
            // Not JSON, keep raw text
        }

        return {
            content,
            visual,
            query,
            usage: {
                input_tokens: data.usage?.input_tokens || 0,
                output_tokens: data.usage?.output_tokens || 0,
            },
        }
    }
}
