"use client"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Hexagon } from "lucide-react"
import { ChartRenderer } from "@/components/dashboard/chat/ChartRenderer"

export interface Message {
    id: string
    role: 'user' | 'assistant'
    content: string
    visual?: any // For charts later
    timestamp: Date
}

export function MessageBubble({ message }: { message: Message }) {
    const isUser = message.role === 'user'

    return (
        <div className={cn("flex w-full gap-4 p-4", isUser ? "flex-row-reverse" : "flex-row")}>
            <Avatar className={cn("h-8 w-8 border", isUser ? "border-border" : "border-primary")}>
                <AvatarFallback className={isUser ? "bg-secondary" : "bg-primary/20 text-primary"}>
                    {isUser ? <User className="h-4 w-4" /> : <Hexagon className="h-4 w-4" />}
                </AvatarFallback>
            </Avatar>

            <div className={cn(
                "flex max-w-[80%] flex-col gap-2 rounded-2xl px-4 py-3 text-sm",
                isUser
                    ? "bg-primary text-primary-foreground rounded-tr-none"
                    : "bg-secondary text-secondary-foreground rounded-tl-none border border-border"
            )}>
                <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                {message.visual && (
                    <div className="mt-4 w-full min-w-[300px] overflow-hidden rounded-xl">
                        <ChartRenderer viz={message.visual} />
                    </div>
                )}
            </div>
        </div>
    )
}
