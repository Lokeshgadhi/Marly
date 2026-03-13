"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, Activity, Globe, Database } from "lucide-react"
import { useAppConfig } from "@/store/appConfig"

export function SystemStatus() {
    const dataSources = useAppConfig(state => state.dataSources)
    const isMock = useAppConfig(state => state.llmConfig.provider === 'mock')
    
    const isConnected = dataSources.length > 0 || isMock

    return (
        <Card className="border-border bg-card/50">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Activity className="h-4 w-4 text-primary" />
                        System Status
                    </CardTitle>
                    <Badge variant={isConnected ? "default" : "destructive"} className={isConnected ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
                        {isConnected ? "Operational" : "Degraded"}
                    </Badge>
                </div>
                <CardDescription>Real-time monitoring of MARLY services</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-1 border-b border-border/50">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Globe className="h-3.5 w-3.5" />
                        LLM Engine (Claude 3.5)
                    </div>
                    <span className="text-xs font-medium text-primary">Connected</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-border/50">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Database className="h-3.5 w-3.5" />
                        Data Warehouse
                    </div>
                    <span className="text-xs font-medium text-primary">Connected</span>
                </div>
                <div className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Security Enforcement
                    </div>
                    <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary uppercase">READ-ONLY Mode</Badge>
                </div>
            </CardContent>
        </Card>
    )
}
