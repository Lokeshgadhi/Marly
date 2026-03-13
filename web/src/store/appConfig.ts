import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface LLMConfig {
    provider: 'openai' | 'anthropic' | 'local' | 'mock'
    apiKey?: string
    customEndpoint?: string
    model?: string
}

export type DataSourceType = 'postgres' | 'bigquery' | 'salesforce' | 'snowflake' | 'csv' | 'braze'

export interface DataSourceConfig {
    id: string
    name: string
    type: DataSourceType
    status: 'connected' | 'disconnected' | 'error' | 'indexing' | 'pending'
    connectedAt?: string
    details?: string
    selectedTables?: string[]
}

interface AppConfigState {
    llmConfig: LLMConfig
    dataSources: DataSourceConfig[]
    brazeExports: any[]
    onboardingComplete: boolean
    businessContext?: { businessType: string; businessContext: string }

    // Actions
    setLLMConfig: (config: Partial<LLMConfig>) => void
    addDataSource: (source: DataSourceConfig) => void
    updateDataSource: (id: string, updates: Partial<DataSourceConfig>) => void
    removeDataSource: (id: string) => void
    addBrazeExport: (data: any) => void
    clearBrazeExports: () => void
    completeOnboarding: () => void
    setBusinessContext: (ctx: { businessType: string; businessContext: string }) => void
    resetConfig: () => void
}

// Default: Anthropic + Mock Snowflake connected
const defaultLLMConfig: LLMConfig = {
    provider: 'anthropic',
    model: 'claude-3-5-sonnet-20241022'
}

const defaultDataSources: DataSourceConfig[] = [
    {
        id: 'snowflake-mock-001',
        name: 'Snowflake (Production)',
        type: 'snowflake',
        status: 'connected',
        connectedAt: new Date().toISOString(),
        details: 'xy12345.us-east-1 • COMPUTE_WH',
        selectedTables: ['CUSTOMERS', 'ORDERS', 'PRODUCTS', 'CAMPAIGNS', 'REVENUE_DAILY']
    }
]

export const useAppConfig = create<AppConfigState>()(
    persist(
        (set) => ({
            llmConfig: defaultLLMConfig,
            dataSources: defaultDataSources,
            brazeExports: [],
            onboardingComplete: false,

            setLLMConfig: (config) =>
                set((state) => ({
                    llmConfig: { ...state.llmConfig, ...config }
                })),

            addDataSource: (source) =>
                set((state) => ({
                    dataSources: [...state.dataSources, source]
                })),

            updateDataSource: (id, updates) =>
                set((state) => ({
                    dataSources: state.dataSources.map(s => s.id === id ? { ...s, ...updates } : s)
                })),

            removeDataSource: (id) =>
                set((state) => ({
                    dataSources: state.dataSources.filter((s) => s.id !== id)
                })),

            addBrazeExport: (data) =>
                set((state) => ({
                    brazeExports: [...state.brazeExports, data]
                })),

            clearBrazeExports: () =>
                set({ brazeExports: [] }),

            completeOnboarding: () =>
                set({ onboardingComplete: true }),

            setBusinessContext: (ctx) =>
                set({ businessContext: ctx }),

            resetConfig: () =>
                set({
                    llmConfig: defaultLLMConfig,
                    dataSources: defaultDataSources,
                    brazeExports: [],
                    onboardingComplete: false,
                    businessContext: undefined
                })
        }),
        {
            name: 'marly-config'
        }
    )
)
