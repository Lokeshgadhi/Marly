"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Database, Share2 } from "lucide-react"
import { useAppConfig } from "@/store/appConfig"
import { SourceCard } from "@/components/dashboard/sources/SourceCard"
import { AddSourceModal } from "@/components/dashboard/sources/AddSourceModal"

export default function ConnectDataPage() {
    const dataSources = useAppConfig(state => state.dataSources)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)

    // Separate braze from databases
    const databases = dataSources.filter(s => s.type !== 'braze')
    const fileSources = dataSources.filter(s => s.type === 'braze')

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Data Sources</h1>
                    <p className="text-muted-foreground mt-1">
                        Connect and manage active databases, warehouses, and file exports.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Share2 className="h-4 w-4" /> Export Config
                    </Button>
                    <Button onClick={() => setIsAddModalOpen(true)} className="gap-2 shadow-lg shadow-primary/20">
                        <Plus className="h-4 w-4" /> Add Source
                    </Button>
                </div>
            </div>

            <div className="space-y-8">
                {/* Database Sources */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Database className="h-5 w-5 text-primary" /> Databases & Warehouses
                    </h3>
                    
                    {databases.length === 0 ? (
                        <div className="col-span-full py-12 text-center rounded-xl border border-dashed border-border bg-secondary/20">
                            <Database className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                            <h3 className="text-lg font-medium text-foreground">No Databases Connected</h3>
                            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto mb-4">
                                Connect to Snowflake, Postgres, or BigQuery to enable MARLY's semantic analytics.
                            </p>
                            <Button variant="secondary" onClick={() => setIsAddModalOpen(true)}>Add Database</Button>
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {databases.map(source => (
                                <SourceCard key={source.id} source={source} />
                            ))}
                            <button 
                                onClick={() => setIsAddModalOpen(true)}
                                className="border border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center hover:bg-secondary/30 transition-colors group"
                            >
                                <Plus className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-sm font-medium mt-2 text-muted-foreground">Add New Connection</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* File Sources (Braze) */}
                {(fileSources.length > 0) && (
                    <div className="pt-6 border-t border-border">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <FileJson className="h-5 w-5 text-primary" /> File Exports
                        </h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {fileSources.map(source => (
                                <SourceCard key={source.id} source={source} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <AddSourceModal 
                open={isAddModalOpen} 
                onOpenChange={setIsAddModalOpen} 
            />
        </div>
    )
}

function FileJson(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
            <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
        </svg>
    )
}
