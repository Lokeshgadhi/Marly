"use client"

import * as React from "react"
import { UploadCloud, File, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface FileUploadProps {
    onFileSelect: (file: File | null) => void
    selectedFile: File | null
    accept?: string
}

export function FileUpload({ onFileSelect, selectedFile, accept = ".csv,.json,.xlsx" }: FileUploadProps) {
    const [isDragging, setIsDragging] = React.useState(false)
    const inputRef = React.useRef<HTMLInputElement>(null)

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onFileSelect(e.dataTransfer.files[0])
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0])
        }
    }

    return (
        <div className="w-full">
            {!selectedFile ? (
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}
                    className={cn(
                        "border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors bg-card",
                        isDragging ? "border-primary bg-primary/10" : "border-muted-foreground/25 hover:border-primary/50"
                    )}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        className="hidden"
                        onChange={handleChange}
                        accept={accept}
                    />
                    <div className="bg-background p-4 rounded-full border border-border shadow-sm mb-4">
                        <UploadCloud className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h4 className="text-lg font-semibold mb-1">Click to upload or drag and drop</h4>
                    <p className="text-sm text-muted-foreground">Supported formats: CSV, JSON, Excel</p>
                </div>
            ) : (
                <div className="border border-border rounded-xl p-4 flex items-center justify-between bg-card">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <File className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium text-sm">{selectedFile.name}</p>
                            <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={(e) => {
                        e.stopPropagation()
                        onFileSelect(null)
                    }}>
                        <X className="w-4 h-4" />
                    </Button>
                </div>
            )}
        </div>
    )
}
