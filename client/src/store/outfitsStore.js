import { create } from 'zustand'
import { db } from '../lib/supabase'
import { openai } from '../lib/openai'

export const useOutfitsStore = create((set, get) => ({
  outfits: [],
  favorites: [],
  loading: false,
  generating: false,
  error: null,

  setOutfits: (outfits) => set({ outfits }),
  setFavorites: (favorites) => set({ favorites }),
  setLoading: (loading) => set({ loading }),
  setGenerating: (generating) => set({ generating }),
  setError: (error) => set({ error }),

  fetchOutfits: async (userId) => {
    set({ loading: true, error: null })
    try {
      const outfits = await db.outfits.getAll(userId)
      set({ outfits, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  fetchFavorites: async (userId) => {
    set({ loading: true, error: null })
    try {
      const favorites = await db.favorites.getAll(userId)
      set({ favorites, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  generateOutfits: async (items, preferences, userId) => {
    set({ generating: true, error: null })
    try {
      const suggestions = await openai.generateOutfits(items, preferences)

      // Save generated outfits to database
      const savedOutfits = []
      for (const suggestion of suggestions) {
        const outfit = await db.outfits.create({
          user_id: userId,
          name: `${preferences.mood || preferences.event || 'Generated'} Outfit`,
          mood: preferences.mood,
          event: preferences.event,
          season: preferences.season,
          items: suggestion.items.map(item => ({
            item_id: item.id,
            category: item.category,
            image_url: item.image_url,
            name: item.name
          })),
          ai_generated: true,
          ai_reasoning: suggestion.reasoning
        })
        savedOutfits.push(outfit)
      }

      set({
        outfits: [...savedOutfits, ...get().outfits],
        generating: false
      })

      return savedOutfits
    } catch (error) {
      set({ error: error.message, generating: false })
      throw error
    }
  },

  addOutfit: async (outfit) => {
    set({ loading: true, error: null })
    try {
      const newOutfit = await db.outfits.create(outfit)
      set({ outfits: [newOutfit, ...get().outfits], loading: false })
      return newOutfit
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  updateOutfit: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const updatedOutfit = await db.outfits.update(id, updates)
      set({
        outfits: get().outfits.map(outfit =>
          outfit.id === id ? updatedOutfit : outfit
        ),
        loading: false
      })
      return updatedOutfit
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  deleteOutfit: async (id) => {
    set({ loading: true, error: null })
    try {
      await db.outfits.delete(id)
      set({
        outfits: get().outfits.filter(outfit => outfit.id !== id),
        loading: false
      })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  toggleFavorite: async (userId, outfitId) => {
    const { favorites } = get()
    const existingFavorite = favorites.find(fav => fav.outfit_id === outfitId)

    try {
      if (existingFavorite) {
        await db.favorites.remove(existingFavorite.id)
        set({ favorites: favorites.filter(fav => fav.id !== existingFavorite.id) })
      } else {
        const newFavorite = await db.favorites.add(userId, outfitId)
        set({ favorites: [...favorites, newFavorite] })
      }
    } catch (error) {
      set({ error: error.message })
      throw error
    }
  },

  isFavorite: (outfitId) => {
    return get().favorites.some(fav => fav.outfit_id === outfitId)
  }
}))

export default useOutfitsStore
