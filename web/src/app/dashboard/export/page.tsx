"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, FileJson, FileSpreadsheet, CheckCircle2 } from "lucide-react"
import { exportToBrazeJSON, exportToBrazeCSV } from "@/lib/braze/brazeExporter"

// Mock cleaned data from DDUP flow
const CLEANED_RECORDS = [
    { id: "CUST-8492", name: "John Doe", email: "john.d@example.com", company: "Google Inc.", phone: "+1-555-0192", country: "US", lifetime_value: 12050 },
    { id: "CUST-2101", name: "Sarah Jenkins", email: "s.jenkins@acme.com", company: "Acme Corp", plan: "Premium", country: "UK", lifetime_value: 8400 },
    { id: "CUST-0094", name: "David Smith", email: "david.smith@yahoo.com", company: "Freelance", plan: "Standard", country: "CA", lifetime_value: 450 },
    { id: "CUST-5511", name: "Emily Chen", email: "emily@startup.io", company: "Startup IO", phone: "+1-234-5678", country: "US", lifetime_value: 23100 },
    { id: "CUST-8822", name: "Michael Rossi", email: "m.rossi@design.it", company: "Rossi Design", plan: "Enterprise", country: "IT", lifetime_value: 45000 }
]

export default function ExportPage() {
    const [exportingJSON, setExportingJSON] = useState(false)
    const [exportingCSV, setExportingCSV] = useState(false)

    const downloadFile = (content: string, filename: string, type: string) => {
        const blob = new Blob([content], { type })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = filename
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
    }

    const handleExportJSON = () => {
        setExportingJSON(true)
        setTimeout(() => {
            const payload = exportToBrazeJSON(CLEANED_RECORDS)
            downloadFile(JSON.stringify(payload, null, 2), "braze_users_export.json", "application/json")
            setExportingJSON(false)
        }, 800)
    }

    const handleExportCSV = () => {
        setExportingCSV(true)
        setTimeout(() => {
            const csvData = exportToBrazeCSV(CLEANED_RECORDS)
            downloadFile(csvData, "braze_users_export.csv", "text/csv")
            setExportingCSV(false)
        }, 800)
    }

    // Generate preview JSON
    const previewJSON = JSON.stringify(exportToBrazeJSON(CLEANED_RECORDS.slice(0, 2)), null, 2)

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Export to Braze</h1>
                <p className="text-muted-foreground">Download your cleaned and deduplicated dataset in Braze-ready formats.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Export Options */}
                <div className="space-y-6">
                    <Card className="border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileJson className="h-5 w-5 text-primary" /> User Track API (JSON)
                            </CardTitle>
                            <CardDescription>
                                Best for direct API uploads. Formatted as a `attributes` array matching exactly what the Braze `/users/track` endpoint expects.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button 
                                onClick={handleExportJSON} 
                                disabled={exportingJSON || exportingCSV}
                                className="w-full gap-2"
                            >
                                {exportingJSON ? "Generating JSON..." : <><Download className="h-4 w-4" /> Download JSON</>}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileSpreadsheet className="h-5 w-5 text-green-500" /> Dashboard Import (CSV)
                            </CardTitle>
                            <CardDescription>
                                Best for manual upload via the Braze Dashboard. Flattens custom attributes into individual columns.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button 
                                variant="outline" 
                                onClick={handleExportCSV} 
                                disabled={exportingJSON || exportingCSV}
                                className="w-full gap-2 border-green-500/30 hover:bg-green-500/10 hover:text-green-500"
                            >
                                {exportingCSV ? "Generating CSV..." : <><Download className="h-4 w-4" /> Download CSV</>}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="border-green-500/20 bg-green-500/5">
                        <CardContent className="pt-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-green-500/20 p-2 rounded-full">
                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-green-500 mb-1">Data is Clean & Verified</h4>
                                    <p className="text-sm text-green-500/80">
                                        All records have passed MARLY's strict Data Hygiene checks. Duplicates have been merged and schema conforms to Braze User standards.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Preview Window */}
                <Card className="border-border bg-card/50 overflow-hidden flex flex-col">
                    <CardHeader className="border-b border-border bg-secondary/30 pb-4">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-sm font-medium">Payload Preview (First 2 Records)</CardTitle>
                            <Badge variant="outline" className="font-mono text-[10px] capitalize">APPLICATION/JSON</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 flex-1 relative">
                        <div className="absolute inset-0 overflow-auto p-4 bg-[#0d1117]">
                            <pre className="text-xs font-mono text-[#e6edf3]">
                                <code>{previewJSON}</code>
                            </pre>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
