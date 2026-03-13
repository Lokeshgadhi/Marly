"use client"

import { Card } from "@/components/ui/card"
import { Database, FileSpreadsheet, Cloud, Server } from "lucide-react"
import { cn } from "@/lib/utils"

export const DATA_SOURCES = [
    { id: "snowflake", name: "Snowflake", icon: Server, description: "Account & Warehouse details" },
    { id: "postgres", name: "PostgreSQL", icon: Database, description: "Connect via connection string" },
    { id: "bigquery", name: "BigQuery", icon: Cloud, description: "Service Account JSON" },
    { id: "salesforce", name: "Salesforce", icon: Server, description: "OAuth2 Integration" },
    { id: "csv", name: "CSV / Excel", icon: FileSpreadsheet, description: "Upload file directly" },
]

interface SourceSelectionProps {
    selectedSource: string | null
    onSelect: (sourceId: string) => void
}

export function SourceSelection({ selectedSource, onSelect }: SourceSelectionProps) {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold">Select Data Source</h3>
                <p className="text-muted-foreground">Choose where your data lives. We'll index it for AI.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DATA_SOURCES.map((source) => (
                    <Card
                        key={source.id}
                        onClick={() => onSelect(source.id)}
                        className={cn(
                            "cursor-pointer hover:border-primary/50 transition-all p-6 flex items-center gap-4 group",
                            selectedSource === source.id ? "border-primary bg-primary/5" : "border-border"
                        )}
                    >
                        <div className={cn(
                            "p-3 rounded-lg transition-colors",
                            selectedSource === source.id ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground group-hover:text-primary"
                        )}>
                            <source.icon className="w-8 h-8" />
                        </div>
                        <div>
                            <h4 className="font-semibold">{source.name}</h4>
                            <p className="text-sm text-muted-foreground">{source.description}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
