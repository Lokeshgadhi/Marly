"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"

const MOCK_TABLES = [
    { name: "users", rows: "1.2M", recommended: true },
    { name: "orders", rows: "850K", recommended: true },
    { name: "products", rows: "5K", recommended: true },
    { name: "events_log", rows: "50M", recommended: false },
    { name: "temp_data", rows: "100", recommended: false },
]

export function ConfigForm() {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h3 className="text-2xl font-bold">Select Data to Index</h3>
                <p className="text-muted-foreground">We found the following tables. Select the ones you want to chat with.</p>
            </div>

            <div className="flex items-center space-x-2 pb-4 border-b border-border">
                <Checkbox id="select-all" />
                <Label htmlFor="select-all" className="font-bold">Select All</Label>
            </div>

            <ScrollArea className="h-[300px] w-full pr-4">
                <div className="space-y-4">
                    {MOCK_TABLES.map((table) => (
                        <div key={table.name} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/30">
                            <div className="flex items-center space-x-3">
                                <Checkbox id={table.name} defaultChecked={table.recommended} />
                                <div className="grid gap-1.5 leading-none">
                                    <Label htmlFor={table.name} className="text-base font-medium cursor-pointer">
                                        {table.name}
                                    </Label>
                                    <span className="text-xs text-muted-foreground">{table.rows} rows</span>
                                </div>
                            </div>
                            {table.recommended && (
                                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-medium">
                                    Recommended
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    )
}
