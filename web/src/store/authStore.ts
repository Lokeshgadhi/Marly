import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
    id: string
    email: string
}

interface AuthState {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    hasCompletedWizard: boolean
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
    logout: () => void
    completeWizard: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            hasCompletedWizard: true, // Default to true for existing users

            login: async (email, password) => {
                set({ isLoading: true })
                
                // Demo credentials check
                if (email === 'admin@gmail.com' && password === 'Admin@2026') {
                    const mockUser = { id: 'admin-id', email: 'admin@gmail.com' }
                    set({ 
                        user: mockUser, 
                        isAuthenticated: true, 
                        isLoading: false,
                        hasCompletedWizard: true // Existing user
                    })
                    return { success: true }
                }

                if (email === 'admin1@gmail.com' && password === 'Admin@2026') {
                    const mockUser = { id: 'admin1-id', email: 'admin1@gmail.com' }
                    set({ 
                        user: mockUser, 
                        isAuthenticated: true, 
                        isLoading: false,
                        hasCompletedWizard: false // New user triggers wizard
                    })
                    return { success: true }
                }

                set({ isLoading: false })
                return { success: false, error: 'Invalid credentials. Use admin@gmail.com or admin1@gmail.com' }
            },

            logout: () => {
                set({ user: null, isAuthenticated: false })
            },

            completeWizard: () => {
                set({ hasCompletedWizard: true })
            }
        }),
        {
            name: 'marly-auth'
        }
    )
)
