"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Database, ShieldCheck, PlusCircle, ArrowRight, Hexagon, Activity, TableProperties, Snowflake } from "lucide-react"
import Link from "next/link"
import { SystemStatus } from "@/components/dashboard/SystemStatus"
import { UsageMonitor } from "@/components/dashboard/UsageMonitor"

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back.</h2>
                    <Badge className="bg-primary/10 text-primary border-primary/20 font-mono text-xs">
                        Snowflake Connected
                    </Badge>
                </div>
                <p className="text-muted-foreground">
                    MARLY is ready to analyze your Snowflake data warehouse with Claude 3.5 Sonnet.
                </p>
            </div>

            {/* CTAs */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="col-span-2 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:border-primary/50 transition-all cursor-pointer group">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                            <MessageSquare className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold text-foreground">Chat with Your Data</p>
                            <p className="text-sm text-muted-foreground">Ask questions in plain English</p>
                        </div>
                        <Button asChild className="shrink-0">
                            <Link href="/dashboard/chat">Start Chat <ArrowRight className="ml-1 h-4 w-4" /></Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card className="border-border hover:border-primary/30 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Conversations</CardTitle>
                        <MessageSquare className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24</div>
                        <p className="text-xs text-muted-foreground">+3 since last login</p>
                    </CardContent>
                </Card>

                <Card className="border-border hover:border-primary/30 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tables Indexed</CardTitle>
                        <Database className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">Snowflake Production</p>
                    </CardContent>
                </Card>
            </div>

            {/* Data source + quick links */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-border">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <Snowflake className="h-4 w-4 text-[#29B5E8]" />
                            Connected Data Source
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Account</span>
                            <span className="text-sm font-mono font-medium">xy12345.us-east-1</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Warehouse</span>
                            <span className="text-sm font-mono font-medium">COMPUTE_WH</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Status</span>
                            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">● CONNECTED</Badge>
                        </div>
                        <div className="border-t border-border pt-3 space-y-1.5">
                            {["CUSTOMERS", "ORDERS", "PRODUCTS", "CAMPAIGNS", "REVENUE_DAILY"].map(t => (
                                <div key={t} className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <TableProperties className="h-3 w-3 text-primary/60" />
                                    <span className="font-mono">{t}</span>
                                    <span className="ml-auto text-primary/60">indexed</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-2 border-border">
                    <CardHeader>
                        <CardTitle className="text-base">Recent Queries</CardTitle>
                        <CardDescription>Your last chat sessions with MARLY</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-3">
                            {[
                                { q: "Show me top 10 customers by revenue", t: "2 hours ago", src: "Snowflake" },
                                { q: "What's the conversion rate for Google Ads campaign?", t: "4 hours ago", src: "Snowflake" },
                                { q: "Daily revenue trend for last 30 days", t: "Yesterday", src: "Snowflake" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-medium text-sm text-foreground">&ldquo;{item.q}&rdquo;</span>
                                        <span className="text-xs text-muted-foreground">Source: {item.src} • {item.t}</span>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary shrink-0" asChild>
                                        <Link href="/dashboard/chat">
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* System Status + Usage */}
            <div className="grid gap-4 md:grid-cols-2">
                <SystemStatus />
                <UsageMonitor />
            </div>
        </div>
    )
}
