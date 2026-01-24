import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Profile } from '@/types'

interface AuthState {
  user: Profile | null
  isAuthenticated: boolean
  isLoading: boolean
  setUser: (user: Profile | null) => void
  setLoading: (loading: boolean) => void
  logout: () => void
}

// Safe localStorage access
const getStorage = () => {
  try {
    return typeof window !== 'undefined' ? localStorage : null
  } catch {
    return null
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null, isAuthenticated: false, isLoading: false }),
    }),
    {
      name: 'siswajob-auth',
      storage: createJSONStorage(() => {
        const storage = getStorage()
        if (!storage) {
          // Fallback to memory storage if localStorage is not available
          const memoryStorage: Record<string, string> = {}
          return {
            getItem: (key: string) => memoryStorage[key] || null,
            setItem: (key: string, value: string) => { memoryStorage[key] = value },
            removeItem: (key: string) => { delete memoryStorage[key] },
          }
        }
        return storage
      }),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
)
