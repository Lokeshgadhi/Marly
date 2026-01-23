import { LLMMessage, LLMProvider, LLMResponse } from "../types"

export class LocalLLMProvider implements LLMProvider {
    id = "local"
    private baseUrl: string
    private model: string

    constructor(baseUrl: string = "http://localhost:1234/v1", model: string = "local-model") {
        this.baseUrl = baseUrl
        this.model = model
    }

    async isAvailable(): Promise<boolean> {
        try {
            const res = await fetch(`${this.baseUrl}/models`)
            return res.ok
        } catch (e) {
            return false
        }
    }

    async chat(messages: LLMMessage[]): Promise<LLMResponse> {
        try {
            const res = await fetch(`${this.baseUrl}/chat/completions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: messages,
                    temperature: 0.7,
                }),
            })

            if (!res.ok) {
                throw new Error(`Local LLM Error: ${res.statusText}`)
            }

            const data = await res.json()

            return {
                content: data.choices[0]?.message?.content || "No response received.",
                usage: {
                    input_tokens: data.usage?.prompt_tokens || 0,
                    output_tokens: data.usage?.completion_tokens || 0
                }
            }
        } catch (error: any) {
            console.error("Local LLM Call Failed:", error)
            return {
                content: `Error connecting to Local LLM: ${error.message}. Is LM Studio running?`,
            }
        }
    }
}
