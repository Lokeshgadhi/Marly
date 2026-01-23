import { LLMMessage, LLMProvider, LLMResponse } from "../types"

export class MockLLMProvider implements LLMProvider {
    id = "mock"

    async isAvailable(): Promise<boolean> {
        return true
    }

    async chat(messages: LLMMessage[]): Promise<LLMResponse> {
        // Simulate thinking delay
        await new Promise(resolve => setTimeout(resolve, 800))

        const lastUserMessage = messages.filter(m => m.role === 'user').pop()?.content || ""

        let response = "I am MARLY (Mock Mode). I didn't connect to a real brain yet."

        if (lastUserMessage.toLowerCase().includes("count")) {
            response = "I went through your database. There are **24** active users in the system."
        } else if (lastUserMessage.toLowerCase().includes("sales")) {
            response = "Total sales for today are **$9,450**. This is a 12% increase from yesterday. Here is the breakdown:"

            // Mock Chart Data
            return {
                content: response,
                visual: {
                    title: "Sales vs Target (Hourly)",
                    type: 'bar',
                    xAxisKey: 'hour',
                    dataKey: 'amount',
                    data: [
                        { hour: '9am', amount: 1200 },
                        { hour: '10am', amount: 2100 },
                        { hour: '11am', amount: 800 },
                        { hour: '12pm', amount: 3200 },
                        { hour: '1pm', amount: 2150 },
                    ]
                },
                usage: { input_tokens: 15, output_tokens: 45 }
            }
        }

        return {
            content: response,
            usage: { input_tokens: 10, output_tokens: 20 }
        }
    }
}
