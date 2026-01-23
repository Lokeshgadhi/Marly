"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface WizardProps {
    steps: { title: string; description?: string }[]
    currentStep: number
    onStepChange: (step: number) => void
    children: React.ReactNode
    isLastStep?: boolean
    isLoading?: boolean
    onComplete?: () => void
}

export function Wizard({
    steps,
    currentStep,
    onStepChange,
    children,
    isLastStep,
    isLoading,
    onComplete,
}: WizardProps) {
    const direction = React.useRef(0)

    const handleNext = () => {
        if (isLastStep) {
            onComplete?.()
        } else {
            direction.current = 1
            onStepChange(currentStep + 1)
        }
    }

    const handleBack = () => {
        if (currentStep > 0) {
            direction.current = -1
            onStepChange(currentStep - 1)
        }
    }

    return (
        <div className="w-full max-w-4xl mx-auto p-6 space-y-8">
            {/* Steps Indicator */}
            <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-secondary rounded-full -z-10" />
                <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full -z-10 transition-all duration-500 ease-in-out"
                    style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                />

                {steps.map((step, index) => {
                    const isCompleted = index < currentStep
                    const isCurrent = index === currentStep

                    return (
                        <div key={index} className="flex flex-col items-center gap-2 bg-background px-2">
                            <div
                                className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all font-bold text-sm",
                                    isCompleted ? "border-primary bg-primary text-primary-foreground" :
                                        isCurrent ? "border-primary text-primary" : "border-muted text-muted-foreground"
                                )}
                            >
                                {index + 1}
                            </div>
                            <span className={cn(
                                "text-xs font-medium transition-colors hidden md:block",
                                isCurrent ? "text-foreground" : "text-muted-foreground"
                            )}>
                                {step.title}
                            </span>
                        </div>
                    )
                })}
            </div>

            {/* Content Area with Transitions */}
            <div className="min-h-[400px] relative overflow-hidden bg-card border border-border rounded-xl p-8 shadow-sm">
                <AnimatePresence mode="wait" initial={false} custom={direction.current}>
                    <motion.div
                        key={currentStep}
                        custom={direction.current}
                        initial={{ x: direction.current > 0 ? 50 : -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: direction.current > 0 ? -50 : 50, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between pt-4">
                <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 0 || isLoading}
                >
                    Back
                </Button>
                <Button
                    onClick={handleNext}
                    disabled={isLoading}
                    className="w-32"
                >
                    {isLoading ? "Processing..." : isLastStep ? "Finish" : "Next"}
                </Button>
            </div>
        </div>
    )
}
