"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppConfig } from "@/store/appConfig"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

export default function OnboardingPage() {
    const router = useRouter()
    const { setLLMConfig, completeOnboarding } = useAppConfig()
    const [step, setStep] = useState(1)
    const [provider, setProvider] = useState<'openai' | 'anthropic' | 'local' | 'mock'>('mock')
    const [apiKey, setApiKey] = useState("")
    const [customEndpoint, setCustomEndpoint] = useState("")

    // Step 2 & 3 state
    const [dataSource, setDataSource] = useState('postgres')
    const [businessType, setBusinessType] = useState('')
    const [businessContext, setBusinessContext] = useState('')

    const handleComplete = () => {
        setLLMConfig({
            provider,
            apiKey: apiKey || undefined,
            customEndpoint: customEndpoint || undefined
        })
        localStorage.setItem('marly_business_context', JSON.stringify({ businessType, businessContext }))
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
                        <Card>
                            <CardHeader className="text-center">
                                <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Sparkles className="h-8 w-8 text-primary" />
                                </div>
                                <CardTitle className="text-3xl">Configure AI Provider</CardTitle>
                                <CardDescription className="text-base">
                                    Select the LLM that will power MARLY's intelligence
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Choose Provider</Label>
                                    <Select value={provider} onValueChange={(value: any) => setProvider(value)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="openai">OpenAI (GPT-4)</SelectItem>
                                            <SelectItem value="anthropic">Anthropic (Claude)</SelectItem>
                                            <SelectItem value="local">Custom / Local LLM</SelectItem>
                                            <SelectItem value="mock">Mock (Testing Only)</SelectItem>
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
                                            className="font-mono"
                                        />
                                    </div>
                                )}

                                {provider === 'local' && (
                                    <div className="space-y-2">
                                        <Label>Custom Endpoint URL</Label>
                                        <Input
                                            value={customEndpoint}
                                            onChange={(e) => setCustomEndpoint(e.target.value)}
                                            placeholder="http://localhost:1234/v1"
                                        />
                                    </div>
                                )}

                                <div className="pt-4">
                                    <Button onClick={() => setStep(2)} className="w-full" size="lg">
                                        Continue to Data Connection
                                        <ArrowRight className="ml-2 h-4 w-4" />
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
                        <Card>
                            <CardHeader>
                                <CardTitle>Connect Data Sources</CardTitle>
                                <CardDescription>
                                    MARLY supports connecting multiple databases and file exports simultaneously
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {['Snowflake', 'Salesforce', 'BigQuery', 'PostgreSQL', 'Braze Export'].map((ds) => (
                                        <div
                                            key={ds}
                                            onClick={() => setDataSource(ds.toLowerCase())}
                                            className={`p-4 border rounded-md cursor-pointer transition-colors ${
                                                dataSource === ds.toLowerCase() ? 'border-primary bg-primary/10' : 'hover:border-primary/50'
                                            }`}
                                        >
                                            <p className="font-medium text-center text-sm">{ds}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 bg-muted rounded-md text-sm text-center">
                                    You can configure exact connection details and select multiple sources in the Dashboard later.
                                </div>
                                <div className="flex gap-2 pt-4">
                                    <Button variant="outline" onClick={() => setStep(1)}>
                                        Back
                                    </Button>
                                    <Button onClick={() => setStep(3)} className="flex-1">
                                        Continue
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
                        <Card>
                            <CardHeader>
                                <CardTitle>Context Questionnaire</CardTitle>
                                <CardDescription>
                                    Help MARLY build accurate semantic understanding of your data
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Primary Business Type</Label>
                                    <Select value={businessType} onValueChange={setBusinessType}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select business type..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ecommerce">E-commerce</SelectItem>
                                            <SelectItem value="saas">SaaS / Software</SelectItem>
                                            <SelectItem value="retail">Retail Store</SelectItem>
                                            <SelectItem value="healthcare">Healthcare</SelectItem>
                                            <SelectItem value="finance">Financial Services</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2 pt-2">
                                    <Label>Describe your core objectives & datasets</Label>
                                    <textarea
                                        value={businessContext}
                                        onChange={(e) => setBusinessContext(e.target.value)}
                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="E.g., We track customer lifetime value, daily product sales, and ad campaign performance..."
                                    />
                                </div>

                                <div className="flex gap-2 pt-4">
                                    <Button variant="outline" onClick={() => setStep(2)}>
                                        Back
                                    </Button>
                                    <Button onClick={handleComplete} className="flex-1">
                                        Finish & Map Data
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                <div className="mt-4 text-center">
                    <div className="flex justify-center gap-2">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className={`h-2 w-2 rounded-full ${i === step ? "bg-primary" : "bg-muted"
                                    }`}
                            />
                        ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                        Step {step} of 3
                    </p>
                </div>
            </div>
        </div>
    )
}
