"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, DollarSign, MessageSquare, TrendingUp } from "lucide-react"

interface TokenUsage {
    date: string
    tokens: number
    cost: number
}

// Mock data for demo
const mockUsageData: TokenUsage[] = [
    { date: "2026-01-16", tokens: 12500, cost: 0.25 },
    { date: "2026-01-15", tokens: 8300, cost: 0.17 },
    { date: "2026-01-14", tokens: 15200, cost: 0.30 },
    { date: "2026-01-13", tokens: 6400, cost: 0.13 },
]

export function UsageMonitor() {
    const totalTokens = mockUsageData.reduce((sum, day) => sum + day.tokens, 0)
    const totalCost = mockUsageData.reduce((sum, day) => sum + day.cost, 0)
    const avgTokensPerDay = Math.round(totalTokens / mockUsageData.length)

    // Mock monthly quota (e.g., 100k tokens)
    const monthlyQuota = 100000
    const usagePercent = (totalTokens / monthlyQuota) * 100

    return (
        <Card>
            <CardHeader>
                <CardTitle>Token Usage & Analytics</CardTitle>
                <CardDescription>
                    Monitor your LLM consumption and costs
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex items-center gap-3 p-4 rounded-lg border bg-card/50">
                        <MessageSquare className="h-8 w-8 text-primary" />
                        <div>
                            <p className="text-2xl font-bold">{totalTokens.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Total Tokens (4 days)</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 rounded-lg border bg-card/50">
                        <DollarSign className="h-8 w-8 text-primary" />
                        <div>
                            <p className="text-2xl font-bold">${totalCost.toFixed(2)}</p>
                            <p className="text-xs text-muted-foreground">Total Cost</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 rounded-lg border bg-card/50">
                        <TrendingUp className="h-8 w-8 text-primary" />
                        <div>
                            <p className="text-2xl font-bold">{avgTokensPerDay.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Avg / Day</p>
                        </div>
                    </div>
                </div>

                {/* Monthly Quota */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Monthly Quota Usage</span>
                        <span className="font-medium">{usagePercent.toFixed(1)}%</span>
                    </div>
                    <Progress value={usagePercent} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                        {(monthlyQuota - totalTokens).toLocaleString()} tokens remaining this month
                    </p>
                </div>

                {/* Detailed breakdown */}
                <Tabs defaultValue="daily" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="daily">Daily Breakdown</TabsTrigger>
                        <TabsTrigger value="history">Chat History</TabsTrigger>
                    </TabsList>

                    <TabsContent value="daily" className="space-y-3 mt-4">
                        {mockUsageData.map((day, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                                <div>
                                    <p className="font-medium">{new Date(day.date).toLocaleDateString('en-US')}</p>
                                    <p className="text-sm text-muted-foreground">{day.tokens.toLocaleString()} tokens</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium">${day.cost.toFixed(2)}</p>
                                    <p className="text-xs text-muted-foreground">Cost</p>
                                </div>
                            </div>
                        ))}
                    </TabsContent>

                    <TabsContent value="history" className="mt-4">
                        <div className="text-center py-8 text-muted-foreground">
                            <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>Chat history will appear here</p>
                            <p className="text-sm">Token usage per conversation</p>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}
