import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Database, BarChart3, PlusCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { SystemStatus } from "@/components/dashboard/SystemStatus"
import { UsageMonitor } from "@/components/dashboard/UsageMonitor"

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, Human.</h2>
                <p className="text-muted-foreground">Here is an overview of your data intelligence.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-gradient-to-br from-card to-card/50 border-border hover:border-primary/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Chats</CardTitle>
                        <MessageSquare className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24</div>
                        <p className="text-xs text-muted-foreground">+3 since last login</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-card to-card/50 border-border hover:border-primary/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Data Sources</CardTitle>
                        <Database className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">Postgres, BigQuery, CSV</p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-card to-card/50 border-border hover:border-primary/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Quick Action</CardTitle>
                        <PlusCircle className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-2">
                            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                                <Link href="/dashboard/chat">Start New Chat</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 border-border">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            You made 3 queries today.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                    <div className="flex flex-col gap-1">
                                        <span className="font-medium text-sm text-foreground">Query: "Sales in NY vs CA"</span>
                                        <span className="text-xs text-muted-foreground">Source: Production DB • 2 hours ago</span>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <div className="col-span-3">
                    {/* System Status & Usage */}
                    <div className="grid gap-6 md:grid-cols-2">
                        <SystemStatus />
                        <UsageMonitor />
                    </div>
                </div>
            </div>
        </div>
    )
}
