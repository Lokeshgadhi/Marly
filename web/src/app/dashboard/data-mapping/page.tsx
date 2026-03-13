"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { BrainCircuit, Database, CheckCircle2, AlertCircle, Sparkles, Snowflake } from "lucide-react"

interface TableEntry {
    name: string
    type: string
    rows: number
    status: "unmapped" | "mapped" | "ignored"
    context?: string
}

const initialTables: TableEntry[] = [
    { name: "CUSTOMERS", type: "table", rows: 15420, status: "unmapped" },
    { name: "ORDERS", type: "table", rows: 45021, status: "unmapped" },
    { name: "PRODUCTS", type: "table", rows: 843, status: "unmapped" },
    { name: "CAMPAIGNS", type: "table", rows: 12, status: "unmapped" },
    { name: "REVENUE_DAILY", type: "table", rows: 365, status: "unmapped" },
    { name: "SNOWFLAKE_METADATA", type: "system", rows: 14, status: "unmapped" },
    { name: "QUERY_HISTORY", type: "system", rows: 84210, status: "unmapped" },
]

export default function DataMappingPage() {
    const [tables, setTables] = useState<TableEntry[]>(initialTables)
    const [isScanning, setIsScanning] = useState(false)
    const [scanComplete, setScanComplete] = useState(false)

    const handleAutoMap = () => {
        setIsScanning(true)
        setScanComplete(false)
        setTimeout(() => {
            setTables(prev => prev.map(t => {
                if (t.name === "SNOWFLAKE_METADATA" || t.name === "QUERY_HISTORY") {
                    return { ...t, status: "ignored" as const, context: "System table — ignored by AI" }
                }
                if (t.name === "CUSTOMERS") return { ...t, status: "mapped" as const, context: "Customer profiles, lifetime values, and plan tiers" }
                if (t.name === "ORDERS") return { ...t, status: "mapped" as const, context: "Purchase history and transaction records" }
                if (t.name === "PRODUCTS") return { ...t, status: "mapped" as const, context: "Product catalog with pricing and inventory" }
                if (t.name === "CAMPAIGNS") return { ...t, status: "mapped" as const, context: "Marketing campaign performance metrics" }
                if (t.name === "REVENUE_DAILY") return { ...t, status: "mapped" as const, context: "Daily revenue rollup and KPIs" }
                return t
            }))
            setIsScanning(false)
            setScanComplete(true)
        }, 2200)
    }

    const handleContextUpdate = (index: number, context: string) => {
        setTables(prev => prev.map((t, i) => i === index ? { ...t, context, status: "mapped" as const } : t))
    }

    const toggleIgnore = (index: number) => {
        setTables(prev => prev.map((t, i) => i === index
            ? { ...t, status: (t.status === "ignored" ? "mapped" : "ignored") as "mapped" | "ignored" }
            : t))
    }

    const mappedCount = tables.filter(t => t.status === "mapped").length
    const ignoredCount = tables.filter(t => t.status === "ignored").length

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <h1 className="text-3xl font-bold tracking-tight">Data Mapping</h1>
                        <Badge className="bg-[#29B5E8]/10 text-[#29B5E8] border-[#29B5E8]/20 flex items-center gap-1">
                            <Snowflake className="h-3 w-3" /> Snowflake Production
                        </Badge>
                    </div>
                    <p className="text-muted-foreground">
                        Define the business context of each table so MARLY can understand your data semantically.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {scanComplete && (
                        <div className="text-sm text-muted-foreground">
                            <span className="text-primary font-medium">{mappedCount} mapped</span> · {ignoredCount} ignored
                        </div>
                    )}
                    <Button onClick={handleAutoMap} disabled={isScanning}>
                        {isScanning ? (
                            <><Sparkles className="h-4 w-4 animate-spin mr-2" />AI Scanning...</>
                        ) : (
                            <><BrainCircuit className="h-4 w-4 mr-2" />Auto-Map with AI</>
                        )}
                    </Button>
                </div>
            </div>

            {scanComplete && (
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                        <p className="font-medium text-primary">AI Mapping Complete</p>
                        <p className="text-sm text-muted-foreground">
                            Identified {mappedCount} business tables, ignored {ignoredCount} system tables. Review and customize below.
                        </p>
                    </div>
                </div>
            )}

            <div className="grid gap-3">
                {tables.map((table, idx) => (
                    <Card key={table.name} className={`transition-all ${table.status === "ignored" ? "opacity-50" : "hover:border-border/80"}`}>
                        <CardContent className="p-4">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                                <div className="flex items-center gap-3 w-full md:w-1/4">
                                    <div className={`p-2 rounded-lg shrink-0 ${table.status === "ignored" ? "bg-muted" : "bg-primary/10"}`}>
                                        <Database className={`h-5 w-5 ${table.status === "ignored" ? "text-muted-foreground" : "text-primary"}`} />
                                    </div>
                                    <div>
                                        <p className="font-mono font-semibold text-sm">{table.name}</p>
                                        <p className="text-xs text-muted-foreground">{table.rows.toLocaleString()} rows · {table.type}</p>
                                    </div>
                                </div>

                                <div className="w-full md:flex-1">
                                    <Input
                                        placeholder="Describe this table (e.g. 'Customer purchase history and transaction data')"
                                        value={table.context || ""}
                                        onChange={(e) => handleContextUpdate(idx, e.target.value)}
                                        disabled={table.status === "ignored"}
                                        className="bg-background text-sm"
                                    />
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                    <Button
                                        variant={table.status === "ignored" ? "outline" : "secondary"}
                                        size="sm"
                                        onClick={() => toggleIgnore(idx)}
                                    >
                                        {table.status === "ignored" ? "Include" : "Ignore"}
                                    </Button>
                                    {table.status === "mapped" && <CheckCircle2 className="h-5 w-5 text-primary" />}
                                    {table.status === "unmapped" && <AlertCircle className="h-5 w-5 text-yellow-500" />}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                    {mappedCount} of {tables.length} tables mapped
                </p>
                <Button size="lg" asChild>
                    <a href="/dashboard/chat">
                        Proceed to Chat <Sparkles className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </div>
        </div>
    )
}
