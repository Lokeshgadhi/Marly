"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useAppConfig } from "@/store/appConfig"
import { Save, TestTube, Trash2, Eye, EyeOff } from "lucide-react"

export default function SettingsPage() {
    const { llmConfig, setLLMConfig, dataSources, resetConfig } = useAppConfig()
    const [showApiKey, setShowApiKey] = useState(false)
    const [testingConnection, setTestingConnection] = useState(false)
    const [testResult, setTestResult] = useState<string | null>(null)

    const handleSaveLLMConfig = () => {
        // In a real app, this would validate and encrypt the API key
        alert("Configuration saved successfully!")
        setTestResult(null)
    }

    const handleTestConnection = async () => {
        setTestingConnection(true)
        setTestResult(null)

        // Simulate API test
        await new Promise(resolve => setTimeout(resolve, 1500))

        if (llmConfig.apiKey && llmConfig.apiKey.length > 10) {
            setTestResult("✅ Connection successful! API is responding.")
        } else {
            setTestResult("❌ Invalid API key. Please check your credentials.")
        }
        setTestingConnection(false)
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your MARLY configuration and integrations
                </p>
            </div>

            <Tabs defaultValue="llm" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="llm">LLM Configuration</TabsTrigger>
                    <TabsTrigger value="sources">Data Sources</TabsTrigger>
                    <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>

                {/* LLM Configuration Tab */}
                <TabsContent value="llm" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>AI Provider Settings</CardTitle>
                            <CardDescription>
                                Configure your preferred LLM provider and API credentials
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="provider">Provider</Label>
                                <Select
                                    value={llmConfig.provider}
                                    onValueChange={(value: any) => setLLMConfig({ provider: value })}
                                >
                                    <SelectTrigger id="provider">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="openai">OpenAI</SelectItem>
                                        <SelectItem value="anthropic">Anthropic (Claude)</SelectItem>
                                        <SelectItem value="local">Local LLM</SelectItem>
                                        <SelectItem value="mock">Mock (Testing)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {llmConfig.provider !== 'mock' && (
                                <div className="space-y-2">
                                    <Label htmlFor="apiKey">API Key</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="apiKey"
                                            type={showApiKey ? "text" : "password"}
                                            value={llmConfig.apiKey || ""}
                                            onChange={(e) => setLLMConfig({ apiKey: e.target.value })}
                                            placeholder="sk-..."
                                            className="font-mono"
                                        />
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => setShowApiKey(!showApiKey)}
                                        >
                                            {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {llmConfig.provider === 'local' && (
                                <div className="space-y-2">
                                    <Label htmlFor="endpoint">Custom Endpoint</Label>
                                    <Input
                                        id="endpoint"
                                        value={llmConfig.customEndpoint || ""}
                                        onChange={(e) => setLLMConfig({ customEndpoint: e.target.value })}
                                        placeholder="http://localhost:1234/v1"
                                    />
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="model">Model</Label>
                                <Input
                                    id="model"
                                    value={llmConfig.model || ""}
                                    onChange={(e) => setLLMConfig({ model: e.target.value })}
                                    placeholder="gpt-4, claude-3-opus-20240229, etc."
                                />
                            </div>

                            <Separator />

                            <div className="flex gap-2">
                                <Button onClick={handleSaveLLMConfig}>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Configuration
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={handleTestConnection}
                                    disabled={testingConnection}
                                >
                                    <TestTube className="mr-2 h-4 w-4" />
                                    {testingConnection ? "Testing..." : "Test Connection"}
                                </Button>
                            </div>

                            {testResult && (
                                <div className="p-4 rounded-lg border bg-muted/50">
                                    <p className="text-sm">{testResult}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Data Sources Tab */}
                <TabsContent value="sources" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Connected Data Sources</CardTitle>
                            <CardDescription>
                                Manage your database and API connections
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {dataSources.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p>No data sources connected yet.</p>
                                    <Button className="mt-4" asChild>
                                        <a href="/dashboard/connect">Connect Data Source</a>
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {dataSources.map((source) => (
                                        <div key={source.id} className="flex items-center justify-between p-4 border rounded-lg">
                                            <div>
                                                <p className="font-medium">{source.name}</p>
                                                <p className="text-sm text-muted-foreground">{source.type}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className={`text-xs px-2 py-1 rounded-full ${source.status === 'connected'
                                                        ? 'bg-primary/20 text-primary'
                                                        : 'bg-destructive/20 text-destructive'
                                                    }`}>
                                                    {source.status}
                                                </span>
                                                <Button variant="ghost" size="icon">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Advanced Tab */}
                <TabsContent value="advanced" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Advanced Settings</CardTitle>
                            <CardDescription>
                                Manage advanced configuration and danger zone actions
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Theme</Label>
                                <p className="text-sm text-muted-foreground">
                                    MARLY uses a Supabase-inspired dark theme by default
                                </p>
                            </div>

                            <Separator />

                            <div className="space-y-2">
                                <Label className="text-destructive">Danger Zone</Label>
                                <div className="flex items-center justify-between p-4 border border-destructive/50 rounded-lg">
                                    <div>
                                        <p className="font-medium">Reset All Settings</p>
                                        <p className="text-sm text-muted-foreground">
                                            This will clear all configuration and require re-setup
                                        </p>
                                    </div>
                                    <Button variant="destructive" onClick={() => {
                                        if (confirm("Are you sure? This cannot be undone.")) {
                                            resetConfig()
                                            alert("Configuration reset successfully")
                                        }
                                    }}>
                                        Reset
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
