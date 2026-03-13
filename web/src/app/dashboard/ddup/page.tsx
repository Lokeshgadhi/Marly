"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Merge, Trash2, AlertTriangle, Brain, RefreshCw, FileSymlink, Sparkles, CheckCircle2, ArrowRight, Database } from "lucide-react"
import { Label } from "@/components/ui/label"
import { MOCK_HYGIENE_DATA } from "@/lib/hygiene/mockData"
import type { DuplicateGroup } from "@/lib/hygiene/types"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"

type Phase = 'idle' | 'analyzing' | 'review' | 'complete'

export default function DDUPPage() {
    const router = useRouter()
    const [phase, setPhase] = useState<Phase>('idle')
    const [progress, setProgress] = useState(0)
    const [groups, setGroups] = useState<DuplicateGroup[]>([])
    const [resolvedCount, setResolvedCount] = useState(0)
    const [selectedGroup, setSelectedGroup] = useState<DuplicateGroup | null>(null)
    const [isMergeModalOpen, setIsMergeModalOpen] = useState(false)

    // Simulate AI Analysis
    const runAnalysis = () => {
        setPhase('analyzing')
        setProgress(0)
        
        const interval = setInterval(() => {
            setProgress(p => {
                if (p >= 100) {
                    clearInterval(interval)
                    setGroups([...MOCK_HYGIENE_DATA.groups])
                    setPhase('review')
                    return 100
                }
                return p + 5
            })
        }, 150)
    }

    const handleResolve = (groupId: string) => {
        setGroups(prev => prev.filter(g => g.id !== groupId))
        setResolvedCount(prev => prev + 1)
        setIsMergeModalOpen(false)
        setSelectedGroup(null)
    }

    const openMergeModal = (group: DuplicateGroup) => {
        setSelectedGroup(group)
        setIsMergeModalOpen(true)
    }

    // Auto-transition to complete when all are resolved
    useEffect(() => {
        if (phase === 'review' && groups.length === 0 && resolvedCount > 0) {
            setPhase('complete')
        }
    }, [groups.length, phase, resolvedCount])

    const healthScore = phase === 'idle' ? 85 : phase === 'complete' ? 100 : MOCK_HYGIENE_DATA.healthScore

    return (
        <div className="space-y-6 max-w-6xl mx-auto text-foreground pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">AI Data Hygiene</h1>
                    <p className="text-muted-foreground mt-1">
                        {phase === 'idle' 
                            ? "Click the button below to detect and resolve duplicate records across your connected sources."
                            : "Detect and resolve duplicate records across your connected sources."
                        }
                    </p>
                </div>
                {phase === 'complete' && (
                    <Button onClick={() => router.push('/dashboard/export')} size="lg" className="gap-2 bg-green-600 hover:bg-green-700 font-semibold shadow-lg shadow-green-600/20">
                        <FileSymlink className="h-4 w-4" /> Export Clean Data
                    </Button>
                )}
            </div>

            {/* Overview Stats */}
            <div className={cn(
                "grid gap-4 md:grid-cols-3 transition-all duration-500",
                (phase === 'idle' || phase === 'analyzing') ? 'opacity-0 scale-95 pointer-events-none h-0 overflow-hidden' : 'opacity-100 scale-100'
            )}>
                <Card className="border-border bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Data Health Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-baseline gap-2">
                            <div className="text-3xl font-bold">{healthScore}%</div>
                            {phase === 'complete' && <Badge className="bg-green-500/10 text-green-500">Perfect</Badge>}
                        </div>
                        <Progress value={healthScore} className={cn("mt-3 h-2", healthScore === 100 && "[&>div]:bg-green-500")} />
                    </CardContent>
                </Card>
                <Card className="border-border bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Records Scanned</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{phase === 'idle' ? '--' : MOCK_HYGIENE_DATA.totalRecordsAnalyzed.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">Across connected tables</p>
                    </CardContent>
                </Card>
                <Card className="border-border bg-card/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Conflict Groups</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-500">
                            {phase === 'idle' ? '--' : groups.length > 0 ? groups.length : 0}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {resolvedCount > 0 ? `${resolvedCount} resolved` : 'Pending review'}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Idle State */}
            {phase === 'idle' && (
                <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-border/40 rounded-3xl bg-card/20 group hover:bg-card/30 transition-all">
                    <div className="bg-primary/10 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform">
                        <Sparkles className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Analysis Required</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto mb-10 leading-relaxed">
                        Detect hidden duplicates and normalize your data records using MARLY&apos;s semantic AI engine.
                    </p>
                    <Button 
                        onClick={runAnalysis} 
                        size="lg" 
                        className="h-14 px-10 gap-3 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-[1.05] active:scale-[0.98]"
                    >
                        Scan & Resolve Duplicates
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </div>
            )}

            {/* Loading State */}
            {phase === 'analyzing' && (
                <Card className="border-primary/20 bg-primary/5">
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
                            <div className="bg-background border border-primary/30 p-4 rounded-full relative shadow-lg">
                                <Brain className="h-8 w-8 text-primary animate-bounce" />
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">MARLY is analyzing your data...</h3>
                        <p className="text-muted-foreground max-w-md mx-auto mb-6">
                            Scanning {MOCK_HYGIENE_DATA.totalRecordsAnalyzed.toLocaleString()} records across multiple tables using semantic matching to find hidden duplicates.
                        </p>
                        <div className="w-full max-w-md space-y-2">
                            <Progress value={progress} className="h-2" />
                            <p className="text-xs text-muted-foreground text-right font-mono">{progress}%</p>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Table View */}
            {phase === 'review' && groups.length > 0 && (
                <Card className="border-border overflow-hidden bg-card/30 backdrop-blur-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-sm text-left">
                            <thead className="bg-secondary/50 border-b border-border">
                                <tr>
                                    <th className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">Source</th>
                                    <th className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">Match %</th>
                                    <th className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">Table</th>
                                    <th className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">Primary ID</th>
                                    <th className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">Duplicate ID</th>
                                    <th className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/50">
                                {groups.map((group) => (
                                    <tr 
                                        key={group.id} 
                                        className="hover:bg-primary/5 transition-colors group"
                                    >
                                        <td className="px-4 py-3 truncate max-w-[150px]">
                                            <div className="flex items-center gap-2 text-foreground font-medium">
                                                <Database className="h-4 w-4 text-primary/60" />
                                                Snowflake
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={cn(
                                                "font-bold px-2 py-0.5 rounded text-xs",
                                                group.confidenceScore >= 90 ? "text-green-500 bg-green-500/10" : "text-yellow-500 bg-yellow-500/10"
                                            )}>
                                                {group.confidenceScore}%
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground capitalize">{group.table}</td>
                                        <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground/80">{group.records[0].id}</td>
                                        <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground/80">{group.records[1].id}</td>
                                        <td className="px-4 py-3 text-right">
                                            <Button 
                                                variant="ghost" 
                                                size="sm" 
                                                onClick={() => openMergeModal(group)}
                                                className="h-8 gap-2 text-primary hover:bg-primary/10"
                                            >
                                                Review
                                                <ArrowRight className="h-3 w-3" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Merge Dialog */}
            <Dialog open={isMergeModalOpen} onOpenChange={setIsMergeModalOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border-border/40 bg-background/95 backdrop-blur-xl shadow-2xl p-0 overflow-hidden">
                    <div className="p-6 border-b border-border bg-secondary/30 backdrop-blur-sm">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                                <Merge className="h-6 w-6 text-primary" />
                                Merge Details: {selectedGroup?.records[0].name}
                            </DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                                Compare and merge potential duplicate records identified by MARLY.
                            </DialogDescription>
                        </DialogHeader>
                    </div>

                    {selectedGroup && (
                        <div className="p-6 space-y-6">
                            {/* AI Reasoning Section */}
                            <div className="bg-primary/5 border border-primary/20 p-5 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Brain className="h-16 w-16 text-primary" />
                                </div>
                                <div className="flex items-center gap-2 text-primary font-bold mb-2">
                                    <Sparkles className="h-4 w-4" />
                                    AI Reasoning
                                </div>
                                <p className="text-sm text-foreground/80 leading-relaxed italic pr-8">
                                    &ldquo;{selectedGroup.reasoning}&rdquo;
                                </p>
                            </div>

                            {/* Comparison View */}
                            <div className="grid grid-cols-2 gap-6 relative">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-background border border-border rounded-full p-2.5 shadow-xl">
                                    <RefreshCw className="h-4 w-4 text-muted-foreground animate-spin-slow" />
                                </div>

                                {/* Primary Record */}
                                <div className="space-y-4 rounded-2xl border border-border p-5 bg-card/20 shadow-sm">
                                    <div className="flex justify-between items-center border-b border-border pb-3 mb-2">
                                        <Badge className="bg-primary/20 text-primary border-none font-bold uppercase tracking-tighter">Master Record</Badge>
                                        <span className="text-[10px] font-mono text-muted-foreground">{selectedGroup.records[0].id}</span>
                                    </div>
                                    <div className="space-y-4">
                                        {['name', 'email', 'company', 'phone', 'country'].map((field) => (
                                            <div key={field} className="space-y-1">
                                                <Label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{field}</Label>
                                                <div className="text-sm font-medium h-6 truncate text-foreground">{selectedGroup.records[0][field as keyof typeof selectedGroup.records[0]] || '-'}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Duplicate Target */}
                                <div className="space-y-4 rounded-2xl border border-destructive/20 p-5 bg-destructive/5 shadow-sm">
                                    <div className="flex justify-between items-center border-b border-border pb-3 mb-2">
                                        <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none font-bold uppercase tracking-tighter">Duplicate Entry</Badge>
                                        <span className="text-[10px] font-mono text-muted-foreground">{selectedGroup.records[1].id}</span>
                                    </div>
                                    <div className="space-y-4">
                                        {['name', 'email', 'company', 'phone', 'country'].map((field) => {
                                            const isConflict = selectedGroup.conflictingFields.includes(field)
                                            return (
                                                <div key={field} className="space-y-1">
                                                    <Label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{field}</Label>
                                                    <div className={cn(
                                                        "text-sm font-medium h-6 truncate",
                                                        isConflict ? "text-yellow-500 font-bold bg-yellow-500/10 px-2 rounded -mx-2" : "text-foreground/80"
                                                    )}>
                                                        {selectedGroup.records[1][field as keyof typeof selectedGroup.records[1]] || '-'}
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <Button 
                                    variant="outline" 
                                    onClick={() => handleResolve(selectedGroup.id)} 
                                    className="gap-2 text-destructive border-destructive/20 hover:bg-destructive/10 h-12 px-6"
                                >
                                    <Trash2 className="h-4 w-4" /> Discard Duplicate
                                </Button>
                                <Button 
                                    onClick={() => handleResolve(selectedGroup.id)} 
                                    className="gap-2 bg-primary hover:bg-primary/90 h-12 px-8 shadow-lg shadow-primary/20"
                                >
                                    <Merge className="h-4 w-4" /> Merge into Master
                                </Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Complete State */}
            {phase === 'complete' && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <Card className="border-green-500/20 bg-green-500/5">
                        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="bg-green-500/10 p-5 rounded-full mb-6 shadow-glow-green">
                                <CheckCircle2 className="h-12 w-12 text-green-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 text-green-500 font-outfit">All Duplicates Resolved</h3>
                            <p className="text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
                                Your dataset is now clean and deduplicated. You can safely export the normalized records to Braze for your marketing campaigns.
                            </p>
                            <Button onClick={() => router.push('/dashboard/export')} className="gap-2 bg-green-600 hover:bg-green-700 h-14 px-10 text-lg font-bold shadow-xl shadow-green-600/30 transition-all hover:scale-105 active:scale-95">
                                <FileSymlink className="h-5 w-5" /> Go to Export
                                <ArrowRight className="h-5 w-5 ml-1" />
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    )
}
