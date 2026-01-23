"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, XCircle, AlertTriangle, RefreshCw } from "lucide-react"

interface StatusItem {
    name: string
    status: "connected" | "disconnected" | "warning" | "loading"
    details: string
    lastSync?: string
}

export function SystemStatus() {
    const statuses: StatusItem[] = [
        { name: "PostgreSQL Database", status: "connected", details: "Latency: 24ms", lastSync: "Now" },
        { name: "Vector Store (pgvector)", status: "connected", details: "Indexed: 14 schemas", lastSync: "5m ago" },
        { name: "LLM Brain (Local/Mock)", status: "warning", details: "Using Mock Provider", lastSync: "N/A" },
        { name: "Data Ingestion Service", status: "connected", details: "Healthy", lastSync: "Now" },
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
                            <Badge variant={item.status === "connected" ? "default" : "outline"} className={
                                item.status === "warning" ? "border-yellow-500 text-yellow-500" : ""
                            }>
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
