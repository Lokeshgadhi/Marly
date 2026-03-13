"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAppConfig, DataSourceType } from "@/store/appConfig"
import { Snowflake, Server, Cloud, FileJson, CheckSquare, Square, Upload } from "lucide-react"

interface AddSourceModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

const SOURCES = [
    { id: "snowflake", name: "Snowflake", icon: Snowflake, type: "database" },
    { id: "postgres", name: "PostgreSQL", icon: Server, type: "database" },
    { id: "bigquery", name: "Google BigQuery", icon: Cloud, type: "database" },
    { id: "braze", name: "Braze JSON Export", icon: FileJson, type: "file" },
]

const MOCK_TABLES = [
    "CUSTOMERS", "ORDERS", "PRODUCTS", "CAMPAIGNS", "REVENUE_DAILY", 
    "EVENTS", "USER_SESSIONS", "PAYMENTS", "INVENTORY"
]

export function AddSourceModal({ open, onOpenChange }: AddSourceModalProps) {
    const addDataSource = useAppConfig(state => state.addDataSource)
    const addBrazeExport = useAppConfig(state => state.addBrazeExport)

    const [step, setStep] = useState(1)
    const [selectedType, setSelectedType] = useState<DataSourceType | null>(null)
    const [configName, setConfigName] = useState("")
    const [details, setDetails] = useState("")
    const [selectedTables, setSelectedTables] = useState<string[]>(["CUSTOMERS", "ORDERS"])
    const [isSaving, setIsSaving] = useState(false)
    const [fileUploaded, setFileUploaded] = useState(false)

    // Reset state when opening
    if (open && step === 0) setStep(1)

    const handleNext = () => setStep(step + 1)
    const handleBack = () => setStep(step - 1)

    const toggleTable = (table: string) => {
        setSelectedTables(prev => 
            prev.includes(table) ? prev.filter(t => t !== table) : [...prev, table]
        )
    }

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileUploaded(true)
            setTimeout(() => {
                // Mock parsing JSON
                addBrazeExport({ users: 15420, date: new Date().toISOString() })
            }, 500)
        }
    }

    const handleSave = () => {
        setIsSaving(true)
        setTimeout(() => {
            addDataSource({
                id: `${selectedType}-${Date.now()}`,
                name: configName || (selectedType === 'braze' ? 'Braze Users' : 'Production Database'),
                type: selectedType!,
                status: 'connected',
                details: details || (selectedType === 'braze' ? 'users_export.json' : 'db.company.internal'),
                selectedTables: selectedType === 'braze' ? undefined : selectedTables,
                connectedAt: new Date().toISOString()
            })
            setIsSaving(false)
            onOpenChange(false)
            
            // Reset for next time
            setTimeout(() => {
                setStep(1)
                setSelectedType(null)
                setConfigName("")
                setDetails("")
                setFileUploaded(false)
            }, 300)
        }, 800)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] border-border bg-card">
                <DialogHeader>
                    <DialogTitle>Add New Data Source</DialogTitle>
                    <DialogDescription>
                        {step === 1 && "Select the type of data you want to connect to MARLY."}
                        {step === 2 && selectedType !== 'braze' && "Enter connection credentials."}
                        {step === 2 && selectedType === 'braze' && "Upload Braze User Track JSON file."}
                        {step === 3 && "Select tables to index into the semantic layer."}
                    </DialogDescription>
                </DialogHeader>

                <div className="py-6">
                    {/* STEP 1: SELECT TYPE */}
                    {step === 1 && (
                        <div className="grid grid-cols-2 gap-4">
                            {SOURCES.map(source => (
                                <button
                                    key={source.id}
                                    onClick={() => setSelectedType(source.id as DataSourceType)}
                                    className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                                        selectedType === source.id 
                                        ? 'border-primary bg-primary/5' 
                                        : 'border-border bg-secondary/30 hover:bg-secondary/80 hover:border-primary/30'
                                    }`}
                                >
                                    <source.icon className={`h-8 w-8 mb-3 ${selectedType === source.id ? 'text-primary' : 'text-muted-foreground'}`} />
                                    <span className="font-semibold text-sm">{source.name}</span>
                                    <span className="text-xs text-muted-foreground mt-1 capitalize">{source.type}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* STEP 2: CREDENTIALS / FILE UPLOAD */}
                    {step === 2 && selectedType !== 'braze' && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Connection Name</Label>
                                <Input value={configName} onChange={e => setConfigName(e.target.value)} placeholder="e.g. Snowflake Analytics" />
                            </div>
                            <div className="space-y-2">
                                <Label>Host / Account URL</Label>
                                <Input value={details} onChange={e => setDetails(e.target.value)} placeholder="e.g. xy12345.us-east-1" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Username</Label>
                                    <Input defaultValue="readonly_user" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Password</Label>
                                    <Input type="password" defaultValue="••••••••" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && selectedType === 'braze' && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <Label>File Name / Description</Label>
                                <Input value={configName} onChange={e => setConfigName(e.target.value)} placeholder="e.g. Q4 Braze Users Export" />
                            </div>
                            
                            <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center bg-secondary/20">
                                <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                                {fileUploaded ? (
                                    <>
                                        <p className="font-medium text-primary">users_export_2023.json mapped successfully!</p>
                                        <p className="text-xs text-muted-foreground mt-1">Found 15,420 user records.</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="font-medium">Upload a valid JSON array or Newline JSON (NDJSON)</p>
                                        <p className="text-xs text-muted-foreground mt-1 mb-4">Max file size: 50MB</p>
                                        <div className="relative">
                                            <Input 
                                                type="file" 
                                                accept=".json,.ndjson" 
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                                                onChange={handleFileUpload}
                                            />
                                            <Button variant="secondary">Browse Files</Button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    )}

                    {/* STEP 3: SELECT TABLES (Not for Braze) */}
                    {step === 3 && (
                        <div className="space-y-4">
                            <h4 className="font-medium text-sm">Select tables to index</h4>
                            <div className="h-[240px] overflow-y-auto pr-2 space-y-2">
                                {MOCK_TABLES.map(table => (
                                    <div 
                                        key={table}
                                        onClick={() => toggleTable(table)}
                                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                                            selectedTables.includes(table) ? 'border-primary bg-primary/5' : 'border-border bg-secondary/50 hover:bg-secondary'
                                        }`}
                                    >
                                        {selectedTables.includes(table) ? (
                                            <CheckSquare className="h-5 w-5 text-primary rounded-sm" />
                                        ) : (
                                            <Square className="h-5 w-5 text-muted-foreground rounded-sm" />
                                        )}
                                        <div className="flex-1">
                                            <p className="text-sm font-mono font-medium">{table}</p>
                                        </div>
                                        {selectedTables.includes(table) && (
                                            <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full uppercase font-semibold tracking-wider">Indexed</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-between mt-4">
                    <Button variant="ghost" onClick={handleBack} disabled={step === 1 || isSaving}>Back</Button>
                    
                    {step < (selectedType === 'braze' ? 2 : 3) ? (
                        <Button onClick={handleNext} disabled={!selectedType || (step===2 && selectedType==='braze' && !fileUploaded)}>
                            Continue
                        </Button>
                    ) : (
                        <Button onClick={handleSave} disabled={isSaving}>
                            {isSaving ? "Connecting..." : "Connect Source"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
