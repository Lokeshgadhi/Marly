"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    MessageSquare,
    Database,
    GitBranch,
    Settings,
    LogOut,
    Hexagon,
    ShieldCheck,
    TableProperties,
    Cpu,
    FileSymlink,
    BarChart2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppConfig } from "@/store/appConfig"
import { useAuthStore } from "@/store/authStore"

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Chat with Data",
        href: "/dashboard/chat",
        icon: MessageSquare,
        highlight: true
    },
    {
        title: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart2,
    },
    {
        label: "DATA",
        type: "separator"
    },
    {
        title: "Data Sources",
        href: "/dashboard/connect",
        icon: Database,
    },
    {
        title: "Data Mapping",
        href: "/dashboard/data-mapping",
        icon: TableProperties,
    },
    {
        title: "Data Hygiene",
        href: "/dashboard/ddup",
        icon: ShieldCheck,
    },
    {
        title: "Export to Braze",
        href: "/dashboard/export",
        icon: FileSymlink,
    },
    {
        label: "SYSTEM",
        type: "separator"
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
]

export function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()
    const { llmConfig, dataSources } = useAppConfig()
    const { logout } = useAuthStore()

    const snowflake = dataSources.find(s => s.type === "snowflake")

    const handleLogout = () => {
        logout()
        router.push("/login")
    }

    return (
        <div className="flex h-screen w-64 flex-col border-r border-border bg-card text-card-foreground">
            <div className="flex h-16 items-center border-b border-border px-6">
                <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-foreground">
                    <Hexagon className="h-8 w-8 text-primary fill-primary/20" />
                    <span>MARLY</span>
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="grid items-start px-4 text-sm font-medium gap-0.5">
                    {sidebarItems.map((item: any, index) => {
                        if (item.type === "separator") {
                            return (
                                <p key={index} className="px-3 pt-4 pb-1 text-[10px] font-semibold tracking-widest text-muted-foreground/60 uppercase">
                                    {item.label}
                                </p>
                            )
                        }

                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={index}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                                    isActive
                                        ? "bg-primary/10 text-primary font-semibold"
                                        : "text-muted-foreground hover:bg-secondary/50",
                                    item.highlight && !isActive && "text-foreground hover:text-primary"
                                )}
                            >
                                <item.icon className={cn("h-4 w-4", item.highlight && !isActive && "text-primary")} />
                                {item.title}
                                {item.highlight && (
                                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                                )}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            {/* Data source indicator */}
            <div className="px-4 pb-2">
                <div className="rounded-lg border border-border bg-secondary/30 p-3 space-y-1.5">
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-xs font-medium text-foreground">
                            {snowflake ? "Snowflake Connected" : "No data source"}
                        </span>
                    </div>
                    {snowflake && (
                        <p className="text-[10px] text-muted-foreground pl-4 truncate">
                            xy12345.us-east-1 • 5 tables
                        </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                        <Cpu className="h-3 w-3 text-primary" />
                        <span className="text-[10px] text-muted-foreground capitalize">
                            {llmConfig.provider === "anthropic" ? "Claude 3.5 Sonnet" : llmConfig.provider}
                        </span>
                    </div>
                </div>
            </div>

            <div className="border-t border-border p-4 pt-2">
                <Button 
                    variant="ghost" 
                    className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={handleLogout}
                >
                    <LogOut className="h-4 w-4" />
                    Log out
                </Button>
            </div>
        </div>
    )
}
