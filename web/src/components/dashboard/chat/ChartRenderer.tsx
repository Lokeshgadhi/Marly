"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Share } from 'lucide-react'
import { exportToBraze } from '@/lib/integrations/braze'

interface ChartData {
    title: string
    type: 'bar' | 'line'
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any[]
    xAxisKey: string
    dataKey: string
}

export function ChartRenderer({ viz }: { viz: ChartData }) {
    if (!viz || !viz.data) return null

    const handleDownload = () => {
        if (!viz.data || viz.data.length === 0) return

        // Convert keys to CSV header
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const keys = Object.keys(viz.data[0] as any)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const csvContent = [
            keys.join(','), // Header
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...viz.data.map((row: any) => keys.map((k: any) => row[k]).join(',')) // Rows
        ].join('\n')

        // Create Download Link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${viz.title.replace(/\s+/g, '_').toLowerCase()}_export.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    const handleBrazeExport = async () => {
        if (!viz.data || viz.data.length === 0) return;

        // Map data to Braze format - simplistic mapping for now
        // In a real app, we'd open a mapping modal
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const attributes = viz.data.map((row: any) => ({
            // Try to find a logical ID or email, otherwise use a generated ID (mocking behavior)
            external_id: row.id || row.user_id || row.email || `mock_user_${Math.random().toString(36).substr(2, 9)}`,
            ...row
        }));

        if (confirm(`Ready to export ${attributes.length} records to Braze?\n(Note: Without API keys, this will run in Mock Mode)`)) {
            const result = await exportToBraze(attributes);
            alert(result.message);
        }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-card border border-border p-2 rounded-lg shadow-xl">
                    <p className="font-bold text-foreground">{label}</p>
                    <p className="text-primary text-sm">
                        {viz.dataKey}: {payload[0].value}
                    </p>
                </div>
            )
        }
        return null
    }

    return (
        <Card className="w-full h-[350px] border-border bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{viz.title}</CardTitle>
                <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={handleBrazeExport} title="Export to Braze">
                        <Share className="h-4 w-4 text-muted-foreground hover:text-primary" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleDownload} title="Download CSV">
                        <Download className="h-4 w-4 text-muted-foreground hover:text-primary" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    {viz.type === 'bar' ? (
                        <BarChart data={viz.data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                            <XAxis
                                dataKey={viz.xAxisKey}
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `$${value}`}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--secondary))' }} />
                            <Bar
                                dataKey={viz.dataKey}
                                fill="hsl(var(--primary))"
                                radius={[4, 4, 0, 0]}
                                barSize={40}
                            />
                        </BarChart>
                    ) : (
                        <LineChart data={viz.data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                            <XAxis
                                dataKey={viz.xAxisKey}
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `$${value}`}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Line
                                type="monotone"
                                dataKey={viz.dataKey}
                                stroke="hsl(var(--primary))"
                                strokeWidth={2}
                                dot={{ fill: 'hsl(var(--background))', stroke: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                                activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
                            />
                        </LineChart>
                    )}
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
