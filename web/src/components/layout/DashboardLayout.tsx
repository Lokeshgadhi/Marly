"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/layout/Sidebar"
import { Header } from "@/components/layout/Header"
import { useAuthStore } from "@/store/authStore"
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { isAuthenticated, isLoading, hasCompletedWizard } = useAuthStore()
    const router = useRouter()

    useEffect(() => {
        if (!isAuthenticated && !isLoading) {
            router.push("/login")
        }
    }, [isAuthenticated, isLoading, router])

    if (!isAuthenticated && !isLoading) {
        return null // Prevent flash of content
    }

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            {!hasCompletedWizard && <OnboardingWizard />}
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
                    {children}
                </main>
            </div>
        </div>
    )
}
