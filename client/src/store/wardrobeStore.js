import { create } from 'zustand'
import { db } from '../lib/supabase'

export const useWardrobeStore = create((set, get) => ({
  items: [],
  loading: false,
  error: null,
  filters: {
    category: null,
    color: null,
    season: null,
    search: ''
  },

  setItems: (items) => set({ items }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setFilters: (filters) => set({ filters: { ...get().filters, ...filters } }),
  clearFilters: () => set({
    filters: { category: null, color: null, season: null, search: '' }
  }),

  fetchItems: async (userId) => {
    set({ loading: true, error: null })
    try {
      const items = await db.items.getAll(userId)
      set({ items, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  addItem: async (item) => {
    set({ loading: true, error: null })
    try {
      const newItem = await db.items.create(item)
      set({ items: [newItem, ...get().items], loading: false })
      return newItem
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  updateItem: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const updatedItem = await db.items.update(id, updates)
      set({
        items: get().items.map(item =>
          item.id === id ? updatedItem : item
        ),
        loading: false
      })
      return updatedItem
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  deleteItem: async (id) => {
    set({ loading: true, error: null })
    try {
      await db.items.delete(id)
      set({
        items: get().items.filter(item => item.id !== id),
        loading: false
      })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  getFilteredItems: () => {
    const { items, filters } = get()
    return items.filter(item => {
      if (filters.category && item.category !== filters.category) return false
      if (filters.color && item.color !== filters.color) return false
      if (filters.season && item.season !== filters.season) return false
      if (filters.search && !item.name?.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      return true
    })
  },

  getCategories: () => {
    const { items } = get()
    return [...new Set(items.map(item => item.category))].filter(Boolean)
  },

  getColors: () => {
    const { items } = get()
    return [...new Set(items.map(item => item.color))].filter(Boolean)
  }
}))

export default useWardrobeStore
