import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../api/client'

interface AuthUser {
  id: string
  email: string
  name: string
}

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, name: string, password: string) => Promise<void>
  logout: () => void
  setTokens: (access: string, refresh: string, user?: AuthUser) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      setTokens: (access, refresh, user) =>
        set((state) => ({ accessToken: access, refreshToken: refresh, user: user ?? state.user })),

      login: async (email, password) => {
        const res = await api.post('/auth/token/', { email, password })
        set({ accessToken: res.data.access, refreshToken: res.data.refresh })
      },

      register: async (email, name, password) => {
        const res = await api.post('/auth/register/', { email, name, password })
        set({
          user: res.data.user,
          accessToken: res.data.access,
          refreshToken: res.data.refresh,
        })
      },

      logout: () => set({ user: null, accessToken: null, refreshToken: null }),
    }),
    {
      name: 'heartsend-auth',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    }
  )
)
