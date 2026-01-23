"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Check, Merge, Trash2, AlertTriangle, Brain } from "lucide-react"

export default function DDUPPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Data Hygiene (DDUP)</h1>
                <p className="text-muted-foreground">Detect and resolve duplicate records to keep your data clean.</p>
            </div>

            {/* Overview Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-border bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Overall Health</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">85%</div>
                        <Progress value={85} className="mt-2 h-2" />
                    </CardContent>
                </Card>
                <Card className="border-border bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Potential Duplicates</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-500">142</div>
                        <p className="text-xs text-muted-foreground mt-1">Across 3 tables</p>
                    </CardContent>
                </Card>
                <Card className="border-border bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Auto-Merged</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-primary">1,204</div>
                        <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
                    </CardContent>
                </Card>
            </div>

            {/* Duplicate List */}
            <Card className="border-border">
                <CardHeader>
                    <CardTitle>Review Duplicates</CardTitle>
                    <CardDescription>We found these high-confidence matches.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex flex-col md:flex-row gap-4 items-start justify-between border-b border-border pb-6 last:border-0 last:pb-0">
                            <div className="flex flex-col gap-6 w-full">
                                {/* Conflict Header & AI Score */}
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-yellow-500/10 p-3 rounded-lg h-fit">
                                            <AlertTriangle className="h-5 w-5 text-yellow-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-lg">Conflict Group #{1000 + i}</h4>
                                            <p className="text-sm text-muted-foreground">Table: <span className="text-foreground">contacts</span></p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <Badge variant="outline" className="border-primary text-primary gap-1 mb-1">
                                            <Brain className="h-3 w-3" /> AI Confidence: 98%
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">Semantic Match</span>
                                    </div>
                                </div>

                                {/* AI Reasoning Box */}
                                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg text-sm">
                                    <p className="font-medium flex items-center gap-2 mb-2 text-primary">
                                        <Brain className="h-4 w-4" />
                                        AI Reasoning
                                    </p>
                                    <p className="text-muted-foreground leading-relaxed">
                                        I detected a high probability match. <span className="text-foreground font-medium">John Doe</span> and <span className="text-foreground font-medium">Jonathan Doe</span> share the same normalized email address. Furthermore, "Google Inc" and "Google" are semantically identical organizations.
                                    </p>
                                </div>

                                {/* Record Comparison Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div className="space-y-3 bg-secondary/30 p-4 rounded-md border border-border">
                                        <Badge variant="default" className="mb-1">Record A (Master)</Badge>
                                        <div className="space-y-1">
                                            <p className="flex justify-between"><span className="text-muted-foreground">Name:</span> <strong>John Doe</strong></p>
                                            <p className="flex justify-between"><span className="text-muted-foreground">Email:</span> <strong>john.d@example.com</strong></p>
                                            <p className="flex justify-between"><span className="text-muted-foreground">Company:</span> <span>Google Inc.</span></p>
                                        </div>
                                    </div>
                                    <div className="space-y-3 bg-secondary/30 p-4 rounded-md border border-border">
                                        <Badge variant="secondary" className="mb-1">Record B (Duplicate)</Badge>
                                        <div className="space-y-1">
                                            <p className="flex justify-between"><span className="text-muted-foreground">Name:</span> <span className="text-yellow-500">Jonathan Doe</span></p>
                                            <p className="flex justify-between"><span className="text-muted-foreground">Email:</span> <strong>john.d@example.com</strong></p>
                                            <p className="flex justify-between"><span className="text-muted-foreground">Company:</span> <span className="text-yellow-500">Google</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-row md:flex-col gap-2">
                                <Button size="sm" className="w-full gap-2">
                                    <Merge className="h-3 w-3" /> Merge
                                </Button>
                                <Button size="sm" variant="outline" className="w-full gap-2 text-muted-foreground hover:text-destructive">
                                    <Trash2 className="h-3 w-3" /> Archive B
                                </Button>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
