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

    const handleComplete = () => {
        setLLMConfig({
            provider,
            apiKey: apiKey || undefined,
            customEndpoint: customEndpoint || undefined
        })
        completeOnboarding()
        router.push("/dashboard")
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
                                <CardTitle className="text-3xl">Welcome to MARLY</CardTitle>
                                <CardDescription className="text-base">
                                    Your AI-powered data intelligence platform
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="font-medium">Conversational Data Analysis</p>
                                            <p className="text-sm text-muted-foreground">
                                                Ask questions in natural language and get instant insights
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="font-medium">Intelligent Data Hygiene</p>
                                            <p className="text-sm text-muted-foreground">
                                                AI-powered duplicate detection with confidence scoring
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="font-medium">Smart Visualizations</p>
                                            <p className="text-sm text-muted-foreground">
                                                Automatic chart generation from your queries
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <Button onClick={() => setStep(2)} className="w-full" size="lg">
                                    Get Started
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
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
                                <CardTitle>Configure AI Provider</CardTitle>
                                <CardDescription>
                                    Connect your LLM to power MARLY's intelligence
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
                                            <SelectItem value="local">Local LLM</SelectItem>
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
                                        <Label>Custom Endpoint</Label>
                                        <Input
                                            value={customEndpoint}
                                            onChange={(e) => setCustomEndpoint(e.target.value)}
                                            placeholder="http://localhost:1234/v1"
                                        />
                                    </div>
                                )}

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
                                <CardTitle>Connect Your Data</CardTitle>
                                <CardDescription>
                                    Link your first data source (you can add more later)
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="text-center py-8">
                                    <p className="text-muted-foreground mb-4">
                                        You can connect databases, APIs, or upload CSV files
                                    </p>
                                    <Button asChild variant="outline">
                                        <a href="/dashboard/connect">
                                            Connect Data Source
                                        </a>
                                    </Button>
                                </div>

                                <div className="flex gap-2 pt-4">
                                    <Button variant="outline" onClick={() => setStep(2)}>
                                        Back
                                    </Button>
                                    <Button onClick={handleSkip} variant="outline" className="flex-1">
                                        Skip for Now
                                    </Button>
                                    <Button onClick={handleComplete} className="flex-1">
                                        Complete Setup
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
