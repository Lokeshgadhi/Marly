"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppConfig } from "@/store/appConfig"
import { ArrowRight, CheckCircle2, Sparkles, Database, Layout, Search, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function OnboardingPage() {
    const router = useRouter()
    const { setLLMConfig, completeOnboarding } = useAppConfig()
    const [step, setStep] = useState(1)
    
    // Step 1: LLM Config
    const [provider, setProvider] = useState<'openai' | 'anthropic' | 'local' | 'mock'>('mock')
    const [apiKey, setApiKey] = useState("")
    const [customEndpoint, setCustomEndpoint] = useState("")
    
    // Step 2 & 3 state
    const [dataSource, setDataSource] = useState('snowflake')
    const [businessType, setBusinessType] = useState('')
    const [businessContext, setBusinessContext] = useState('')

    const handleComplete = () => {
        setLLMConfig({
            provider,
            apiKey: apiKey || undefined,
            customEndpoint: customEndpoint || undefined
        })
        
        completeOnboarding()
        router.push("/dashboard/data-mapping")
    }

    const handleSkip = () => {
        setLLMConfig({ provider: 'mock' })
        completeOnboarding()
        router.push("/dashboard")
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <div className="w-full max-w-2xl">
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
                            <CardHeader className="text-center">
                                <div className="mx-auto mb-4 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                                    <Sparkles className="h-8 w-8 text-primary" />
                                </div>
                                <CardTitle className="text-3xl font-bold tracking-tight">Welcome to MARLY</CardTitle>
                                <CardDescription className="text-base mt-2">
                                    Configure your AI brain to start generating insights.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>AI Provider</Label>
                                        <Select value={provider} onValueChange={(value: any) => setProvider(value)}>
                                            <SelectTrigger className="bg-secondary/50 border-border">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="openai">OpenAI (GPT-4)</SelectItem>
                                                <SelectItem value="anthropic">Anthropic (Claude 3.5)</SelectItem>
                                                <SelectItem value="local">Custom / Local LLM</SelectItem>
                                                <SelectItem value="mock">Demo Mode (Mock)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {provider !== 'mock' && (
                                        <div className="space-y-2">
                                            <Label>API Key</Label>
                                            <Input
                                                type="password"
                                                value={apiKey}
                                                onChange={(e) => setApiKey(e.target.value)}
                                                placeholder="sk-..."
                                                className="bg-secondary/50 border-border font-mono"
                                            />
                                        </div>
                                    )}
                                </div>

                                {provider === 'local' && (
                                    <div className="space-y-2">
                                        <Label>Custom Endpoint URL</Label>
                                        <Input
                                            value={customEndpoint}
                                            onChange={(e) => setCustomEndpoint(e.target.value)}
                                            placeholder="http://localhost:1234/v1"
                                            className="bg-secondary/50 border-border"
                                        />
                                    </div>
                                )}

                                <div className="pt-4 space-y-4">
                                    <Button onClick={() => setStep(2)} className="w-full h-12 text-base font-semibold" size="lg">
                                        Continue to Data Connection
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" onClick={handleSkip} className="w-full text-muted-foreground hover:text-foreground">
                                        Skip for now (uses Demo Mode)
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <div className="flex items-center gap-3 mb-2 text-primary">
                                    <Database className="h-5 w-5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Step 2</span>
                                </div>
                                <CardTitle className="text-2xl font-bold">Connect Data Sources</CardTitle>
                                <CardDescription>
                                    Select your primary data warehouse. You can add more sources later.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { id: 'snowflake', name: 'Snowflake', icon: '❄️' },
                                        { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                                        { id: 'bigquery', name: 'BigQuery', icon: '☁️' },
                                        { id: 'salesforce', name: 'Salesforce', icon: '☁️' },
                                        { id: 'braze', name: 'Braze Export', icon: '🔥' },
                                        { id: 'custom', name: 'Connect New...', icon: '➕' }
                                    ].map((ds) => (
                                        <button
                                            key={ds.id}
                                            onClick={() => setDataSource(ds.id)}
                                            className={cn(
                                                "relative flex items-center gap-3 p-4 rounded-xl border transition-all text-left group",
                                                dataSource === ds.id 
                                                    ? "bg-primary/10 border-primary shadow-[0_0_15px_rgba(var(--primary),0.1)]" 
                                                    : "bg-secondary/30 border-border hover:border-primary/50 hover:bg-secondary/50"
                                            )}
                                        >
                                            <span className="text-2xl">{ds.icon}</span>
                                            <span className={cn(
                                                "font-medium text-sm transition-colors",
                                                dataSource === ds.id ? "text-primary" : "text-foreground/70"
                                            )}>{ds.name}</span>
                                            {dataSource === ds.id && (
                                                <div className="absolute top-2 right-2">
                                                    <CheckCircle2 className="h-4 w-4 text-primary" />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                
                                <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-start gap-3">
                                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <Zap className="h-4 w-4 text-primary" />
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        MARLY will analyze your schema and prepare a semantic mapping for precise querying. 
                                        Connection details are handled in the next stage.
                                    </p>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <Button variant="outline" onClick={() => setStep(1)} className="h-12 border-border font-medium">
                                        Back
                                    </Button>
                                    <Button onClick={() => setStep(3)} className="flex-1 h-12 text-base font-semibold">
                                        Next: Business Context
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <div className="flex items-center gap-3 mb-2 text-primary">
                                    <Layout className="h-5 w-5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Step 3</span>
                                </div>
                                <CardTitle className="text-2xl font-bold">Context Questionnaire</CardTitle>
                                <CardDescription>
                                    Tell us about your organization to improve LLM accuracy.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Primary Business Type</Label>
                                    <Select value={businessType} onValueChange={setBusinessType}>
                                        <SelectTrigger className="bg-secondary/50 border-border">
                                            <SelectValue placeholder="Select business type..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ecommerce">E-commerce / D2C</SelectItem>
                                            <SelectItem value="saas">SaaS / Enterprise Software</SelectItem>
                                            <SelectItem value="retail">Omnichannel Retail</SelectItem>
                                            <SelectItem value="healthcare">Healthcare & Life Sciences</SelectItem>
                                            <SelectItem value="finance">Financial Services</SelectItem>
                                            <SelectItem value="other">Other / Custom Architecture</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Core Objectives & Datasets</Label>
                                    <textarea
                                        value={businessContext}
                                        onChange={(e) => setBusinessContext(e.target.value)}
                                        className="flex min-h-[120px] w-full rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground"
                                        placeholder="E.g., We track customer LTV, daily revenue, and ad campaign performance in Snowflake..."
                                    />
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <Button variant="outline" onClick={() => setStep(2)} className="h-12 border-border font-medium">
                                        Back
                                    </Button>
                                    <Button onClick={handleComplete} className="flex-1 h-12 text-base font-semibold shadow-lg shadow-primary/20">
                                        Finish & Map Data
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                <div className="mt-8">
                    <div className="flex justify-center gap-2">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className={cn(
                                    "h-1.5 rounded-full transition-all duration-300",
                                    i === step ? "w-8 bg-primary" : "w-1.5 bg-muted"
                                )}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
