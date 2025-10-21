import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { auth } from '../lib/supabase'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      loading: true,
      error: null,

      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      signUp: async ({ email, password, name }) => {
        set({ loading: true, error: null })
        try {
          const data = await auth.signUp({ email, password, name })
          set({ user: data.user, session: data.session, loading: false })
          return data
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      signIn: async ({ email, password }) => {
        set({ loading: true, error: null })
        try {
          const data = await auth.signIn({ email, password })
          set({ user: data.user, session: data.session, loading: false })
          return data
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      signOut: async () => {
        set({ loading: true, error: null })
        try {
          await auth.signOut()
          set({ user: null, session: null, loading: false })
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      initializeAuth: async () => {
        set({ loading: true })
        try {
          const user = await auth.getCurrentUser()
          set({ user, loading: false })
        } catch (error) {
          set({ user: null, loading: false })
        }
      },

      isAuthenticated: () => {
        return !!get().user
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        session: state.session
      })
    }
  )
)

export default useAuthStore
