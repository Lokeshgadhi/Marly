"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Database, Plus, RefreshCw, Trash2, CheckCircle2, AlertCircle, FileJson, Snowflake, Server, Cloud } from "lucide-react"
import { DataSourceConfig, useAppConfig } from "@/store/appConfig"
import { cn } from "@/lib/utils"

interface SourceCardProps {
    source: DataSourceConfig
    onEdit?: (source: DataSourceConfig) => void
    onReindex?: (sourceId: string) => void
}

export function SourceCard({ source, onEdit, onReindex }: SourceCardProps) {
    const removeDataSource = useAppConfig(state => state.removeDataSource)

    const Icon = () => {
        switch (source.type) {
            case 'postgres': return <Database className="h-6 w-6 text-blue-500" />
            case 'snowflake': return <Snowflake className="h-6 w-6 text-[#29B5E8]" />
            case 'bigquery': return <Cloud className="h-6 w-6 text-blue-400" />
            case 'salesforce': return <Cloud className="h-6 w-6 text-cyan-500" />
            case 'braze': return <FileJson className="h-6 w-6 text-orange-500" />
            default: return <Server className="h-6 w-6 text-muted-foreground" />
        }
    }

    const StatusBadge = () => {
        switch (source.status) {
            case 'connected':
                return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20"><CheckCircle2 className="h-3 w-3 mr-1" /> Connected</Badge>
            case 'indexing':
                return <Badge variant="outline" className="text-primary border-primary/50"><RefreshCw className="h-3 w-3 mr-1 animate-spin" /> Indexing</Badge>
            case 'error':
                return <Badge variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20"><AlertCircle className="h-3 w-3 mr-1" /> Error</Badge>
            default:
                return <Badge variant="secondary">Pending</Badge>
        }
    }

    const isBraze = source.type === 'braze'
    const tableCount = source.selectedTables?.length || 0

    return (
        <Card className="flex flex-col border-border hover:border-border/80 transition-all bg-card/50 hover:bg-card">
            <CardHeader className="flex flex-row items-start justify-between pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-secondary/50 border border-border">
                        <Icon />
                    </div>
                    <div>
                        <CardTitle className="text-base font-semibold">{source.name}</CardTitle>
                        <CardDescription className="text-xs uppercase tracking-wider font-semibold mt-0.5">
                            {source.type}
                        </CardDescription>
                    </div>
                </div>
                <StatusBadge />
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Details</span>
                        <span className="font-mono text-xs truncate max-w-[180px]" title={source.details}>{source.details || "N/A"}</span>
                    </div>
                    
                    {!isBraze && (
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Tables Selected</span>
                            <span className="font-medium bg-secondary px-2 py-0.5 rounded-md text-xs">{tableCount}</span>
                        </div>
                    )}
                    
                    {isBraze && (
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">JSON Records</span>
                            <span className="font-medium bg-secondary px-2 py-0.5 rounded-md text-xs">Indexed</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-border mt-auto">
                    {onEdit && (
                        <Button variant="secondary" size="sm" className="w-full flex-1" onClick={() => onEdit(source)}>
                            Edit Configuration
                        </Button>
                    )}
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        onClick={() => onReindex && onReindex(source.id)}
                        title="Reindex Data"
                    >
                        <RefreshCw className={cn("h-4 w-4", source.status === 'indexing' && "animate-spin")} />
                    </Button>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                        onClick={() => removeDataSource(source.id)}
                        title="Remove Source"
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
