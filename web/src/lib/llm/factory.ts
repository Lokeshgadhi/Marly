import { LLMProvider } from "./types"
import { LocalLLMProvider } from "./providers/local"
import { MockLLMProvider } from "./providers/mock"
import { AnthropicProvider } from "./providers/anthropic"

export class LLMFactory {
    static getProvider(config?: any): LLMProvider {
        // Priority: runtime config -> env var -> anthropic
        const providerType = config?.provider || process.env.LLM_PROVIDER || "anthropic"

        switch (providerType) {
            case "anthropic":
                return new AnthropicProvider(
                    config?.apiKey || process.env.ANTHROPIC_API_KEY
                )
            case "local":
                return new LocalLLMProvider(
                    config?.customEndpoint || process.env.LOCAL_LLM_URL,
                    process.env.LOCAL_LLM_MODEL
                )
            case "mock":
            default:
                console.warn("Using MOCK LLM Provider")
                return new MockLLMProvider()
        }
    }
}
