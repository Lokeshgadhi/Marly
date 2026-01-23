"use client"

import { Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center gap-4 border-b border-border bg-background/80 backdrop-blur-md px-6">
            <div className="flex-1">
                <h1 className="text-lg font-semibold text-foreground">Overview</h1>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Notifications</span>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-border bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:text-primary">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Profile</span>
                </Button>
            </div>
        </header>
    )
}
