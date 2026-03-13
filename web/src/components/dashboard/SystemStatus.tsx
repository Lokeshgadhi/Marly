"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react"
import { useAppConfig } from "@/store/appConfig"

interface StatusItem {
    name: string
    status: "connected" | "disconnected" | "warning" | "loading"
    details: string
    lastSync?: string
}

export function SystemStatus() {
    const { llmConfig, dataSources } = useAppConfig()

    const providerLabel = {
        anthropic: "Anthropic (Claude)",
        openai: "OpenAI (GPT-4)",
        local: "Local / Custom LLM",
        mock: "Mock Provider"
    }[llmConfig.provider] || "Unknown"

    const isLLMConfigured = llmConfig.provider !== "mock"

    const snowflakeSource = dataSources.find(s => s.type === "snowflake")

    const statuses: StatusItem[] = [
        {
            name: "Snowflake Data Warehouse",
            status: snowflakeSource ? "connected" : "disconnected",
            details: snowflakeSource?.details || "Not connected",
            lastSync: "Just now"
        },
        {
            name: "Vector Store (Schema Index)",
            status: "connected",
            details: "Indexed: 5 tables (CUSTOMERS, ORDERS, PRODUCTS, CAMPAIGNS, REVENUE_DAILY)",
            lastSync: "5m ago"
        },
        {
            name: `LLM Brain (${providerLabel})`,
            status: isLLMConfigured ? "connected" : "warning",
            details: isLLMConfigured
                ? `Model: ${llmConfig.model || "default"} • Read-Only enforced`
                : "No API key configured — using mock",
            lastSync: isLLMConfigured ? "Active" : "N/A"
        },
        {
            name: "Security Layer",
            status: "connected",
            details: "READ-ONLY mode active — write ops blocked",
            lastSync: "Always"
        },
    ]

    return (
        <Card className="border-border">
            <CardHeader>
                <CardTitle className="text-lg">System Status</CardTitle>
                <CardDescription>Real-time health of your intelligence stack.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {statuses.map((item, i) => (
                    <div key={item.name}>
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                {item.status === "connected" && <CheckCircle2 className="h-4 w-4 text-primary" />}
                                {item.status === "warning" && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                                {item.status === "disconnected" && <XCircle className="h-4 w-4 text-destructive" />}
                                <span className="text-sm font-medium">{item.name}</span>
                            </div>
                            <Badge
                                variant={item.status === "connected" ? "default" : "outline"}
                                className={item.status === "warning" ? "border-yellow-500 text-yellow-500" : ""}
                            >
                                {item.status.toUpperCase()}
                            </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground ml-6">
                            <span>{item.details}</span>
                            {item.lastSync && <span>Updated: {item.lastSync}</span>}
                        </div>
                        {i < statuses.length - 1 && <Separator className="my-4" />}
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
