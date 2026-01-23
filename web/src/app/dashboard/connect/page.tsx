"use client"

import { useState } from "react"
import { Wizard } from "@/components/ui/wizard"
import { SourceSelection } from "@/components/dashboard/wizard/SourceSelection"
import { AuthForm } from "@/components/dashboard/wizard/AuthForm"
import { ConfigForm } from "@/components/dashboard/wizard/ConfigForm"
import { useRouter } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ConnectDataPage() {
    const router = useRouter()
    const [step, setStep] = useState(0)
    const [source, setSource] = useState<string | null>(null)
    const [authConfig, setAuthConfig] = useState({})
    const [isProcessing, setIsProcessing] = useState(false)

    const handleAuthChange = (key: string, value: any) => {
        setAuthConfig(prev => ({ ...prev, [key]: value }))
    }

    const handleComplete = async () => {
        setIsProcessing(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        setIsProcessing(false)
        setStep(3)
    }

    const steps = [
        { title: "Select Source", description: "Choose provider" },
        { title: "Authentication", description: "Secure connect" },
        { title: "Configuration", description: "Select tables" },
        { title: "Complete", description: "Ready" },
    ]

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Connect Data Source</h1>
                <p className="text-muted-foreground mt-2">Follow the wizard to index your data for MARLY.</p>
            </div>

            <Wizard
                steps={steps}
                currentStep={step}
                onStepChange={setStep}
                isLastStep={step === 2}
                isLoading={isProcessing}
                onComplete={handleComplete}
            >
                {step === 0 && (
                    <SourceSelection selectedSource={source} onSelect={setSource} />
                )}

                {step === 1 && source && (
                    <AuthForm sourceId={source} config={authConfig} onChange={handleAuthChange} />
                )}

                {step === 2 && (
                    <ConfigForm />
                )}

                {step === 3 && (
                    <div className="flex flex-col items-center justify-center space-y-4 py-10">
                        <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center">
                            <CheckCircle2 className="h-10 w-10 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold">Connection Successful!</h3>
                        <p className="text-center text-muted-foreground max-w-md">
                            We are now indexing your data in the background. You can start chatting, but answers might be limited until indexing completes.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
                            <Button onClick={() => router.push("/dashboard/chat")}>Start Chatting</Button>
                        </div>
                    </div>
                )}
            </Wizard>
        </div>
    )
}
