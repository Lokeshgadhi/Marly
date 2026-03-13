export interface LLMMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface LLMResponse {
    content: string;
    visual?: any;
    query?: string;
    usage?: {
        input_tokens: number;
        output_tokens: number;
    };
}

export interface LLMProvider {
    /**
     * The unique identifier for this provider (e.g., 'anthropic', 'openai', 'local')
     */
    id: string;

    /**
     * Send a chat completion request to the LLM.
     */
    chat(messages: LLMMessage[]): Promise<LLMResponse>;

    /**
     * Check if the provider is configured and available.
     */
    isAvailable(): Promise<boolean>;
}

export type LLMConfig = {
    provider: 'anthropic' | 'openai' | 'local';
    apiKey?: string;
    baseUrl?: string; // For local LLMs
    model?: string;
}
