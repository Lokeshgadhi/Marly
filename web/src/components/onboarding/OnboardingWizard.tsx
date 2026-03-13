"use client"

import { useState } from "react"
import { Wizard } from "@/components/ui/wizard"
import { useAuthStore } from "@/store/authStore"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Brain, Rocket, Target, User, CheckCircle2, Snowflake, Database, Cloud, FileJson, ArrowRight } from "lucide-react"

export function OnboardingWizard() {
    const { completeWizard, user } = useAuthStore()
    const [step, setStep] = useState(0)
    const [selectedSource, setSelectedSource] = useState<string | null>(null)
    const [credentials, setCredentials] = useState({
        name: '',
        host: '',
        user: '',
        pass: '',
        warehouse: '',
        database: '',
        projectId: '',
        datasetId: '',
        apiKey: '',
        instanceUrl: ''
    })

    const steps = [
        { title: "Connect", description: "Select data source" },
        { title: "Personalize", description: "Tell us about your role" },
        { title: "Goal", description: "What do you want to achieve?" }
    ]

    return (
        <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-card border border-border rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                <Wizard
                    steps={steps}
                    currentStep={step}
                    onStepChange={setStep}
                    isLastStep={step === steps.length - 1}
                    onComplete={completeWizard}
                >
                    {step === 0 && (
                        <div className="space-y-6 py-4">
                            {!selectedSource ? (
                                <>
                                    <div className="mb-8 text-center md:text-left">
                                        <h2 className="text-3xl font-bold font-outfit mb-2">Add New Data Source</h2>
                                        <p className="text-muted-foreground">Select the type of data you want to connect to MARLY.</p>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            { id: 'snowflake', name: 'Snowflake', type: 'Database', icon: Snowflake },
                                            { id: 'postgres', name: 'PostgreSQL', type: 'Database', icon: Database },
                                            { id: 'bigquery', name: 'Google BigQuery', type: 'Database', icon: Cloud },
                                            { id: 'braze', name: 'Braze JSON Export', type: 'File', icon: FileJson }
                                        ].map((source) => (
                                            <button
                                                key={source.id}
                                                onClick={() => setSelectedSource(source.id)}
                                                className="flex flex-col items-center justify-center p-8 rounded-2xl border border-border bg-card/40 hover:border-primary/50 hover:bg-primary/5 transition-all group relative overflow-hidden h-44"
                                            >
                                                <div className="mb-4 bg-secondary/50 p-3 rounded-full group-hover:bg-primary/10 transition-colors">
                                                    <source.icon className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                                                </div>
                                                <div className="text-lg font-bold text-foreground mb-1">{source.name}</div>
                                                <div className="text-xs text-muted-foreground uppercase tracking-widest">{source.type}</div>
                                                
                                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h2 className="text-3xl font-bold font-outfit mb-2">Add New Data Source</h2>
                                            <p className="text-muted-foreground">Enter connection credentials for {selectedSource.charAt(0).toUpperCase() + selectedSource.slice(1)}.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <Label className="text-sm font-medium text-foreground">Connection Name</Label>
                                            <Input 
                                                placeholder={`e.g. ${selectedSource.charAt(0).toUpperCase() + selectedSource.slice(1)} Analytics`} 
                                                className="h-12 bg-background/50 border-white/5 focus:border-primary/50" 
                                                value={credentials.name}
                                                onChange={(e) => setCredentials({...credentials, name: e.target.value})}
                                            />
                                        </div>

                                        {selectedSource !== 'braze' && (
                                            <div className="space-y-2">
                                                <Label className="text-sm font-medium text-foreground">Host / Account URL</Label>
                                                <Input 
                                                    placeholder="e.g. xy12345.us-east-1" 
                                                    className="h-12 bg-background/50 border-white/5 focus:border-primary/50" 
                                                    value={credentials.host}
                                                    onChange={(e) => setCredentials({...credentials, host: e.target.value})}
                                                />
                                            </div>
                                        )}

                                        {selectedSource === 'snowflake' && (
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">Warehouse</Label>
                                                    <Input 
                                                        placeholder="COMPUTE_WH" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.warehouse}
                                                        onChange={(e) => setCredentials({...credentials, warehouse: e.target.value})}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">Database</Label>
                                                    <Input 
                                                        placeholder="MARLY_DB" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.database}
                                                        onChange={(e) => setCredentials({...credentials, database: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {selectedSource === 'bigquery' && (
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">Project ID</Label>
                                                    <Input 
                                                        placeholder="marly-analytics-41" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.projectId}
                                                        onChange={(e) => setCredentials({...credentials, projectId: e.target.value})}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">Dataset ID</Label>
                                                    <Input 
                                                        placeholder="marketing_data" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.datasetId}
                                                        onChange={(e) => setCredentials({...credentials, datasetId: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {selectedSource === 'braze' && (
                                            <div className="space-y-6">
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">REST API Instance URL</Label>
                                                    <Input 
                                                        placeholder="e.g. https://rest.iad-01.braze.com" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.instanceUrl}
                                                        onChange={(e) => setCredentials({...credentials, instanceUrl: e.target.value})}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">API Key</Label>
                                                    <Input 
                                                        type="password"
                                                        placeholder="••••••••••••••••••••" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.apiKey}
                                                        onChange={(e) => setCredentials({...credentials, apiKey: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {selectedSource !== 'braze' && selectedSource !== 'bigquery' && (
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">Username</Label>
                                                    <Input 
                                                        placeholder="readonly_user" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.user}
                                                        onChange={(e) => setCredentials({...credentials, user: e.target.value})}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-sm font-medium text-foreground">Password</Label>
                                                    <Input 
                                                        type="password"
                                                        placeholder="••••••••" 
                                                        className="h-12 bg-background/50 border-white/5" 
                                                        value={credentials.pass}
                                                        onChange={(e) => setCredentials({...credentials, pass: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex justify-between items-center pt-6">
                                        <button 
                                            onClick={() => setSelectedSource(null)}
                                            className="text-sm font-bold text-foreground hover:text-primary transition-colors px-4 py-2"
                                        >
                                            Back
                                        </button>
                                        <Button 
                                            onClick={() => setStep(1)}
                                            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 px-8 rounded-xl shadow-lg shadow-primary/20"
                                        >
                                            Continue
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {step === 1 && (
                        <div className="space-y-6 py-4">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-secondary p-2 rounded-lg">
                                    <User className="h-5 w-5 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold">How will you be using MARLY?</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[
                                    { id: 'growth', label: 'Growth', desc: 'Acquisition & Retention' },
                                    { id: 'marketer', label: 'Marketer', desc: 'Campaign Optimization' },
                                    { id: 'engineer', label: 'Engineer', desc: 'Data Pipeline & Infra' }
                                ].map((role) => (
                                    <button
                                        key={role.id}
                                        className="p-4 rounded-xl border border-border bg-card/50 hover:border-primary hover:bg-primary/5 transition-all text-left group"
                                    >
                                        <div className="font-bold mb-1 group-hover:text-primary">{role.label}</div>
                                        <div className="text-xs text-muted-foreground">{role.desc}</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 py-4">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-secondary p-2 rounded-lg">
                                    <Target className="h-5 w-5 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold">What is your primary goal?</h2>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Project Name</Label>
                                    <Input placeholder="e.g. Q1 Data Cleaning" className="h-12 bg-background/50" />
                                </div>
                                <div className="grid grid-cols-1 gap-3">
                                    {[
                                        'Deduplicate customer records',
                                        'Export clean data to Braze',
                                        'Analyze data health',
                                        'Other'
                                    ].map((goal) => (
                                        <button
                                            key={goal}
                                            className="p-4 rounded-xl border border-border bg-card/50 hover:border-primary hover:bg-primary/5 transition-all text-left flex items-center justify-between group"
                                        >
                                            <span className="text-sm font-medium">{goal}</span>
                                            <CheckCircle2 className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </Wizard>
            </div>
        </div>
    )
}
