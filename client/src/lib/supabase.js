import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
})

// Auth helpers
export const auth = {
  signUp: async ({ email, password, name }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name
        }
      }
    })
    if (error) throw error
    return data
  },

  signIn: async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw error
    return data
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  },

  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange(callback)
  }
}

// Database helpers
export const db = {
  // Items (clothing)
  items: {
    getAll: async (userId) => {
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data
    },

    create: async (item) => {
      const { data, error } = await supabase
        .from('items')
        .insert([item])
        .select()
        .single()
      if (error) throw error
      return data
    },

    update: async (id, updates) => {
      const { data, error } = await supabase
        .from('items')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return data
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('items')
        .delete()
        .eq('id', id)
      if (error) throw error
    }
  },

  // Outfits
  outfits: {
    getAll: async (userId) => {
      const { data, error } = await supabase
        .from('outfits')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data
    },

    create: async (outfit) => {
      const { data, error } = await supabase
        .from('outfits')
        .insert([outfit])
        .select()
        .single()
      if (error) throw error
      return data
    },

    update: async (id, updates) => {
      const { data, error } = await supabase
        .from('outfits')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return data
    },

    delete: async (id) => {
      const { error } = await supabase
        .from('outfits')
        .delete()
        .eq('id', id)
      if (error) throw error
    }
  },

  // Favorites
  favorites: {
    getAll: async (userId) => {
      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          outfit:outfits(*)
        `)
        .eq('user_id', userId)
      if (error) throw error
      return data
    },

    add: async (userId, outfitId) => {
      const { data, error } = await supabase
        .from('favorites')
        .insert([{ user_id: userId, outfit_id: outfitId }])
        .select()
        .single()
      if (error) throw error
      return data
    },

    remove: async (id) => {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('id', id)
      if (error) throw error
    }
  },

  // User profile
  profile: {
    get: async (userId) => {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single()
      if (error && error.code !== 'PGRST116') throw error // Ignore not found
      return data
    },

    update: async (userId, updates) => {
      const { data, error } = await supabase
        .from('user_profiles')
        .upsert({ id: userId, ...updates })
        .select()
        .single()
      if (error) throw error
      return data
    }
  }
}

export default supabase
