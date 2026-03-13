"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Sparkles, Database, Hexagon, User, Copy, Check, ChevronDown, Terminal } from "lucide-react"
import { ChartRenderer } from "@/components/dashboard/chat/ChartRenderer"
import { cn } from "@/lib/utils"
import { useAppConfig } from "@/store/appConfig"

export interface Message {
    id: string
    role: "user" | "assistant"
    content: string
    visual?: any
    query?: string
    timestamp: Date
    isError?: boolean
}

const SUGGESTED_QUERIES = [
    "Show me total revenue by month",
    "Which customers have the highest lifetime value?",
    "How are my campaigns performing?",
    "What are the top 5 products by sales?",
    "Show me daily orders for the last month",
]

function TypingIndicator() {
    return (
        <div className="flex items-end gap-3 px-4 py-2">
            <Avatar className="h-8 w-8 border border-primary/40 shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary">
                    <Hexagon className="h-4 w-4" />
                </AvatarFallback>
            </Avatar>
            <div className="bg-secondary border border-border rounded-2xl rounded-tl-none px-4 py-3">
                <div className="flex gap-1.5 items-center h-5">
                    <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:0ms]" />
                    <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:150ms]" />
                    <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:300ms]" />
                </div>
            </div>
        </div>
    )
}

function MessageBubble({ message }: { message: Message }) {
    const isUser = message.role === "user"
    const [copied, setCopied] = React.useState(false)
    const [isQueryExpanded, setIsQueryExpanded] = React.useState(false)

    const handleCopy = async () => {
        await navigator.clipboard.writeText(message.content)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className={cn("group flex items-end gap-3 px-4 py-1.5", isUser ? "flex-row-reverse" : "flex-row")}>
            <Avatar className={cn("h-8 w-8 border shrink-0", isUser ? "border-border" : "border-primary/40")}>
                <AvatarFallback className={isUser ? "bg-secondary text-foreground" : "bg-primary/10 text-primary"}>
                    {isUser ? <User className="h-4 w-4" /> : <Hexagon className="h-4 w-4" />}
                </AvatarFallback>
            </Avatar>

            <div className={cn("flex max-w-[78%] flex-col gap-2", isUser ? "items-end" : "items-start")}>
                <div
                    className={cn(
                        "relative px-4 py-3 text-sm leading-relaxed shadow-sm",
                        isUser
                            ? "bg-primary text-primary-foreground rounded-2xl rounded-br-sm"
                            : message.isError
                            ? "bg-destructive/10 border border-destructive/20 text-destructive rounded-2xl rounded-bl-sm"
                            : "bg-secondary border border-border text-foreground rounded-2xl rounded-bl-sm"
                    )}
                >
                    <p className="whitespace-pre-wrap">{message.content}</p>

                    {!isUser && (
                        <button
                            onClick={handleCopy}
                            className="absolute -right-8 top-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-muted-foreground hover:text-foreground"
                        >
                            {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                    )}
                </div>

                {message.query && !isUser && (
                    <div className="w-full mt-1 mb-2">
                        <button
                            onClick={() => setIsQueryExpanded(!isQueryExpanded)}
                            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <Terminal className="h-3 w-3" />
                            <span>View executed query</span>
                            <ChevronDown className={cn("h-3 w-3 transition-transform", isQueryExpanded && "rotate-180")} />
                        </button>
                        
                        {isQueryExpanded && (
                            <div className="mt-2 text-xs font-mono bg-zinc-950 text-zinc-300 p-3 rounded-lg border border-zinc-800 overflow-x-auto">
                                <pre><code>{message.query}</code></pre>
                            </div>
                        )}
                    </div>
                )}

                {message.visual && (
                    <div className="w-full min-w-[320px] max-w-[560px]">
                        <ChartRenderer viz={message.visual} />
                    </div>
                )}

                <span className="text-[10px] text-muted-foreground px-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
            </div>
        </div>
    )
}

export function ChatInterface() {
    const llmConfig = useAppConfig((state) => state.llmConfig)
    const dataSources = useAppConfig((state) => state.dataSources)
    
    const [messages, setMessages] = React.useState<Message[]>([
        {
            id: "welcome",
            role: "assistant",
            content:
                "Hello! I'm MARLY, your AI data intelligence assistant.\n\nI'm connected to your **Snowflake Production** warehouse with read-only access to 5 tables: Customers, Orders, Products, Campaigns, and Revenue.\n\nAsk me anything about your data in plain English — I'll analyze it and visualize the results for you.",
            timestamp: new Date(),
        },
    ])
    const [input, setInput] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)
    const [showScrollDown, setShowScrollDown] = React.useState(false)
    const scrollAreaRef = React.useRef<HTMLDivElement>(null)
    const bottomRef = React.useRef<HTMLDivElement>(null)
    const inputRef = React.useRef<HTMLTextAreaElement>(null)

    const scrollToBottom = (smooth = true) => {
        bottomRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "instant" })
    }

    React.useEffect(() => {
        scrollToBottom()
    }, [messages, isLoading])

    const handleSubmit = async (e?: React.FormEvent, overrideInput?: string) => {
        e?.preventDefault()
        const text = overrideInput ?? input
        if (!text.trim() || isLoading) return

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: text,
            timestamp: new Date(),
        }

        setMessages((prev) => [...prev, userMsg])
        setInput("")
        setIsLoading(true)

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
                    llmConfig: llmConfig,
                }),
            })

            if (!response.ok) {
                throw new Error(await response.text())
            }

            const data = await response.json()

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: data.content || "I'm sorry, I didn't get a response. Please try again.",
                visual: data.visual,
                query: data.query,
                timestamp: new Date(),
            }
            setMessages((prev) => [...prev, aiMsg])
        } catch (error: any) {
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "I encountered a connection issue. Please check your API configuration and try again.",
                timestamp: new Date(),
                isError: true,
            }
            setMessages((prev) => [...prev, errorMsg])
        } finally {
            setIsLoading(false)
            setTimeout(() => inputRef.current?.focus(), 50)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSubmit()
        }
    }

    const hasOnlyWelcome = messages.length === 1

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] rounded-xl border border-border bg-card shadow-sm overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center">
                            <Hexagon className="h-4 w-4 text-primary" />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold">MARLY</p>
                        <p className="text-[10px] text-muted-foreground capitalize">
                            {llmConfig.provider === 'anthropic' ? 'Claude 3.5 Sonnet' : llmConfig.provider} • {dataSources.length > 0 ? 'Connected' : 'Offline'}
                        </p>
                    </div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-2.5 py-1">
                    <Database className="h-3 w-3 text-primary" />
                    <span className="text-[10px] font-medium text-primary">READ-ONLY</span>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto" ref={scrollAreaRef}>
                <div className="py-4 space-y-1">
                    {messages.map((msg) => (
                        <MessageBubble key={msg.id} message={msg} />
                    ))}
                    {isLoading && <TypingIndicator />}
                    <div ref={bottomRef} />
                </div>
            </div>

            {/* Suggested Queries (shown when no conversation yet) */}
            {hasOnlyWelcome && !isLoading && (
                <div className="px-4 pb-3">
                    <p className="text-xs text-muted-foreground mb-2 font-medium">Try asking:</p>
                    <div className="flex flex-wrap gap-2">
                        {SUGGESTED_QUERIES.map((q) => (
                            <button
                                key={q}
                                onClick={() => handleSubmit(undefined, q)}
                                className="text-xs px-3 py-1.5 rounded-full border border-border bg-secondary hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-colors text-muted-foreground"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-border bg-background">
                <form onSubmit={handleSubmit} className="flex items-end gap-2">
                    <div className="flex-1 relative">
                        <textarea
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask about your data... (Enter to send, Shift+Enter for new line)"
                            rows={1}
                            className="w-full resize-none rounded-xl border border-border bg-secondary px-4 py-3 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all min-h-[48px] max-h-[120px] overflow-y-auto"
                            style={{ height: "auto" }}
                            onInput={(e) => {
                                const target = e.target as HTMLTextAreaElement
                                target.style.height = "auto"
                                target.style.height = Math.min(target.scrollHeight, 120) + "px"
                            }}
                        />
                    </div>
                    <Button
                        type="submit"
                        size="icon"
                        disabled={isLoading || !input.trim()}
                        className="h-12 w-12 rounded-xl shrink-0 bg-primary hover:bg-primary/90 disabled:opacity-40 transition-all"
                    >
                        {isLoading ? (
                            <Sparkles className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                    </Button>
                </form>
                <p className="text-[10px] text-muted-foreground mt-2 text-center">
                    MARLY has strict READ-ONLY access to your data. No modifications will be made.
                </p>
            </div>
        </div>
    )
}
