import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface LLMConfig {
    provider: 'openai' | 'anthropic' | 'local' | 'mock'
    apiKey?: string
    customEndpoint?: string
    model?: string
}

export interface DataSourceConfig {
    id: string
    name: string
    type: 'postgres' | 'bigquery' | 'salesforce' | 'csv'
    status: 'connected' | 'disconnected' | 'error'
    connectedAt?: string
}

interface AppConfigState {
    llmConfig: LLMConfig
    dataSources: DataSourceConfig[]
    onboardingComplete: boolean

    // Actions
    setLLMConfig: (config: Partial<LLMConfig>) => void
    addDataSource: (source: DataSourceConfig) => void
    removeDataSource: (id: string) => void
    completeOnboarding: () => void
    resetConfig: () => void
}

const defaultLLMConfig: LLMConfig = {
    provider: 'mock',
    model: 'gpt-4'
}

export const useAppConfig = create<AppConfigState>()(
    persist(
        (set) => ({
            llmConfig: defaultLLMConfig,
            dataSources: [],
            onboardingComplete: false,

            setLLMConfig: (config) =>
                set((state) => ({
                    llmConfig: { ...state.llmConfig, ...config }
                })),

            addDataSource: (source) =>
                set((state) => ({
                    dataSources: [...state.dataSources, source]
                })),

            removeDataSource: (id) =>
                set((state) => ({
                    dataSources: state.dataSources.filter((s) => s.id !== id)
                })),

            completeOnboarding: () =>
                set({ onboardingComplete: true }),

            resetConfig: () =>
                set({
                    llmConfig: defaultLLMConfig,
                    dataSources: [],
                    onboardingComplete: false
                })
        }),
        {
            name: 'marly-config'
        }
    )
)
