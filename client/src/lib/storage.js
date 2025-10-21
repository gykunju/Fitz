import { supabase } from './supabase'

// Supabase Storage - 100% FREE (1GB storage included)
export const storage = {
  uploadImage: async (file, options = {}) => {
    try {
      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `items/${fileName}`

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('wardrobe-items')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (error) {
        throw error
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('wardrobe-items')
        .getPublicUrl(filePath)

      return {
        url: publicUrl,
        publicId: filePath,
        thumbnail: publicUrl, // Supabase automatically optimizes images
        width: null, // Can be determined client-side if needed
        height: null,
        format: fileExt
      }
    } catch (error) {
      console.error('Supabase storage upload error:', error)
      throw error
    }
  },

  // Get optimized image URL with transformations
  getOptimizedUrl: (publicUrl, options = {}) => {
    const {
      width = 800,
      height = 800,
      quality = 80
    } = options

    // Supabase supports image transformations via URL parameters
    // https://supabase.com/docs/guides/storage/image-transformations
    const url = new URL(publicUrl)
    url.searchParams.set('width', width)
    url.searchParams.set('height', height)
    url.searchParams.set('quality', quality)

    return url.toString()
  },

  // Get thumbnail URL
  getThumbnailUrl: (publicUrl) => {
    return storage.getOptimizedUrl(publicUrl, { width: 300, height: 300 })
  },

  // Delete image
  deleteImage: async (filePath) => {
    try {
      const { error } = await supabase.storage
        .from('wardrobe-items')
        .remove([filePath])

      if (error) {
        throw error
      }

      return true
    } catch (error) {
      console.error('Delete error:', error)
      throw error
    }
  },

  // Convert file to base64 (for Gemini vision API)
  fileToBase64: (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        // Remove the data URL prefix to get just the base64 string
        const base64 = reader.result.split(',')[1]
        resolve(base64)
      }
      reader.onerror = (error) => reject(error)
    })
  },

  // Get file type
  getFileType: (file) => {
    return file.type || 'image/jpeg'
  }
}

export default storage
