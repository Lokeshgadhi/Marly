import { ChatInterface } from "@/components/dashboard/chat/ChatInterface"

export default function ChatPage() {
    return (
        <div className="h-full flex flex-col gap-0">
            <div className="mb-4 px-6 pt-2">
                <h2 className="text-2xl font-bold tracking-tight">Chat with Data</h2>
                <p className="text-muted-foreground">Ask questions in natural language. MARLY understands your data.</p>
            </div>
            <ChatInterface />
        </div>
    )
}
