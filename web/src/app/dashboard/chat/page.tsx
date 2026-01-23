import { ChatInterface } from "@/components/dashboard/chat/ChatInterface"

export default function ChatPage() {
    return (
        <div className="h-full">
            <div className="mb-4">
                <h2 className="text-2xl font-bold tracking-tight">Chat with Data</h2>
                <p className="text-muted-foreground">Ask questions in natural language. MARLY understands your data.</p>
            </div>
            <ChatInterface />
        </div>
    )
}
