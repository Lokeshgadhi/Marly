"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Save, RefreshCw } from "lucide-react"
import type { EnhancedTableConfig } from "@/lib/data/enrich"

interface SchemaEditorProps {
    initialSchema: EnhancedTableConfig[]
}

export function SchemaEditor({ initialSchema }: SchemaEditorProps) {
    const [schema, setSchema] = React.useState<EnhancedTableConfig[]>(initialSchema)
    const [isEnriching, setIsEnriching] = React.useState(false)
    const [isSaving, setIsSaving] = React.useState(false)

    const handleEnrich = async () => {
        setIsEnriching(true)
        try {
            const response = await fetch('/api/schema/enrich', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ schema })
            })

            if (!response.ok) throw new Error('Enrichment failed')

            const result = await response.json()
            if (result.success) {
                setSchema(result.data)
            }
        } catch (error) {
            console.error("Failed to enrich schema", error)
            alert("Failed to auto-enrich schema. check console.")
        } finally {
            setIsEnriching(false)
        }
    }

    const handleSave = async () => {
        setIsSaving(true);
        // Simulate save
        await new Promise(r => setTimeout(r, 800));
        alert("Schema mappings saved successfully!");
        setIsSaving(false);
    }

    const updateTable = (index: number, field: keyof EnhancedTableConfig, value: string) => {
        const newSchema = [...schema]
        newSchema[index] = { ...newSchema[index], [field]: value }
        setSchema(newSchema)
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Data Schema</h2>
                    <p className="text-muted-foreground">Manage how MARLY understands your data.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleEnrich} disabled={isEnriching}>
                        <Sparkles className={`mr-2 h-4 w-4 ${isEnriching ? 'animate-spin' : 'text-primary'}`} />
                        {isEnriching ? 'Analyzing...' : 'Auto-Enrich via AI'}
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                    </Button>
                </div>
            </div>

            <div className="grid gap-6">
                {schema.map((table, i) => (
                    <Card key={table.tableName}>
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="font-mono text-xs">{table.tableName}</Badge>
                                        <span className="text-muted-foreground text-sm">→</span>
                                        <Input
                                            value={table.humanName || table.tableName}
                                            onChange={(e) => updateTable(i, 'humanName', e.target.value)}
                                            className="h-7 w-[200px] font-semibold"
                                        />
                                    </div>
                                    <CardDescription>
                                        <Textarea
                                            value={table.description || ''}
                                            onChange={(e) => updateTable(i, 'description', e.target.value)}
                                            placeholder="Add a description for the AI..."
                                            className="min-h-[60px] mt-2 w-full max-w-2xl"
                                        />
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border bg-muted/30 p-4">
                                <div className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">Columns</div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {table.columns.map(col => (
                                        <div key={col.name} className="flex items-center gap-2 text-sm">
                                            <div className="h-2 w-2 rounded-full bg-primary/50" />
                                            <span className="font-mono text-xs text-secondary-foreground">{col.name}</span>
                                            <span className="text-muted-foreground text-xs italic">({col.type})</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
