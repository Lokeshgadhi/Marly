"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/ui/file-upload"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, UploadCloud, CheckCircle2, FileJson, ShieldCheck } from "lucide-react"

interface AuthFormProps {
    sourceId: string
    config: any
    onChange: (key: string, value: any) => void
}

export function AuthForm({ sourceId, config, onChange }: AuthFormProps) {
    if (sourceId === "postgres") {
        return (
            <div className="space-y-4">
                <h3 className="text-xl font-semibold">PostgreSQL Credentials</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Host</Label>
                        <Input placeholder="db.example.com" value={config.host} onChange={(e) => onChange("host", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Port</Label>
                        <Input placeholder="5432" value={config.port} onChange={(e) => onChange("port", e.target.value)} />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Database Name</Label>
                    <Input placeholder="my_analytics_db" value={config.database} onChange={(e) => onChange("database", e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Username</Label>
                        <Input placeholder="postgres" value={config.user} onChange={(e) => onChange("user", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Password</Label>
                        <Input type="password" placeholder="••••••••" value={config.password} onChange={(e) => onChange("password", e.target.value)} />
                    </div>
                </div>
            </div>
        )
    }

    if (sourceId === "snowflake") {
        return (
            <div className="space-y-4">
                <h3 className="text-xl font-semibold">Snowflake Credentials</h3>
                <div className="space-y-2">
                    <Label>Account Identifier</Label>
                    <Input placeholder="xy12345.us-east-1" value={config.account} onChange={(e) => onChange("account", e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Username</Label>
                        <Input placeholder="admin" value={config.user} onChange={(e) => onChange("user", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Password</Label>
                        <Input type="password" placeholder="••••••••" value={config.password} onChange={(e) => onChange("password", e.target.value)} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Warehouse</Label>
                        <Input placeholder="COMPUTE_WH" value={config.warehouse} onChange={(e) => onChange("warehouse", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Role (Optional)</Label>
                        <Input placeholder="ACCOUNTADMIN" value={config.role} onChange={(e) => onChange("role", e.target.value)} />
                    </div>
                </div>
            </div>
        )
    }

    if (sourceId === "bigquery") {
        return (
            <div className="space-y-6">
                <h3 className="text-xl font-semibold">BigQuery Service Account</h3>
                <Alert className="border-primary/50 bg-primary/10 text-primary">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Requirement</AlertTitle>
                    <AlertDescription>
                        You need a Service Account with <code>BigQuery Data Viewer</code> and <code>BigQuery Job User</code> roles.
                    </AlertDescription>
                </Alert>

                <div className="border-2 border-dashed border-border rounded-lg p-10 flex flex-col items-center justify-center text-center hover:bg-secondary/50 transition-colors cursor-pointer">
                    <UploadCloud className="h-10 w-10 text-muted-foreground mb-4" />
                    <p className="font-medium">Drag & Drop JSON Key here</p>
                    <p className="text-sm text-muted-foreground mt-2">or click to browse</p>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                    <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or paste content</span></div>
                </div>

                <Textarea
                    placeholder='{ "type": "service_account", "project_id": "..." }'
                    className="font-mono text-xs h-32"
                    onChange={(e) => onChange("jsonKey", e.target.value)}
                />
            </div>
        )
    }

    if (sourceId === "salesforce") {
        return (
            <div className="flex flex-col items-center justify-center py-10 space-y-6">
                <div className="bg-[#00A1E0] p-4 rounded-full">
                    <img src="https://www.salesforce.com/news/wp-content/uploads/sites/3/2021/05/Salesforce-Logo.png" alt="Salesforce" className="h-8 invert brightness-0" />
                </div>
                <h3 className="text-xl font-semibold">Connect to Salesforce</h3>
                <p className="text-center text-muted-foreground max-w-md">
                    We use OAuth2 to securely connect to your Salesforce instance. We will only request read access to standard objects.
                </p>
                <Button size="lg" className="w-full max-w-sm bg-[#00A1E0] hover:bg-[#008CA1] text-white">
                    Authenticate with Salesforce
                </Button>
            </div>
        )
    }

    if (sourceId === "csv") {
        return (
            <div className="space-y-6">
                <div className="space-y-2">
                    <h3 className="text-lg font-medium">Upload Data File</h3>
                    <p className="text-sm text-muted-foreground">Upload your CSV or Excel file to instantly analyze it.</p>
                </div>

                <FileUpload
                    selectedFile={config.file || null}
                    onFileSelect={(file) => onChange("file", file)}
                />

                <div className="bg-secondary/20 border border-primary/20 rounded-lg p-4 flex gap-3 items-start">
                    <ShieldCheck className="w-5 h-5 text-primary mt-0.5" />
                    <div className="text-sm">
                        <p className="font-medium">Data Privacy First</p>
                        <p className="text-muted-foreground">Your file is processed locally or in our secure cloud. We never train public models on your data.</p>
                    </div>
                </div>
            </div>
        )
    }

    // Default or Unknown
    return <div>Select a valid source</div>
}
