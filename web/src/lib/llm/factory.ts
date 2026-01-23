import { LLMProvider } from "./types"
import { LocalLLMProvider } from "./providers/local"
import { MockLLMProvider } from "./providers/mock"
// import { AnthropicProvider } from "./providers/anthropic"

export class LLMFactory {
    static getProvider(): LLMProvider {
        const providerType = process.env.LLM_PROVIDER || "mock"

        switch (providerType) {
            case "local":
                return new LocalLLMProvider(
                    process.env.LOCAL_LLM_URL,
                    process.env.LOCAL_LLM_MODEL
                )
            case "anthropic":
                // return new AnthropicProvider(process.env.ANTHROPIC_API_KEY)
                throw new Error("Anthropic not implemented yet")
            case "mock":
            default:
                console.warn("Using MOCK LLM Provider")
                return new MockLLMProvider()
        }
    }
}
