const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export const cloudinary = {
  uploadImage: async (file, options = {}) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', uploadPreset)

    // Optional transformations
    if (options.removeBackground) {
      formData.append('transformation', 'e_background_removal')
    }

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      )

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()

      return {
        url: data.secure_url,
        publicId: data.public_id,
        width: data.width,
        height: data.height,
        format: data.format,
        thumbnail: data.eager?.[0]?.secure_url || generateThumbnailUrl(data.public_id)
      }
    } catch (error) {
      console.error('Cloudinary upload error:', error)
      throw error
    }
  },

  getOptimizedUrl: (publicId, options = {}) => {
    const {
      width = 'auto',
      quality = 'auto',
      format = 'auto',
      crop = 'fill'
    } = options

    return `https://res.cloudinary.com/${cloudName}/image/upload/w_${width},q_${quality},f_${format},c_${crop}/${publicId}`
  },

  getThumbnailUrl: (publicId) => {
    return generateThumbnailUrl(publicId)
  },

  removeBackground: async (publicId) => {
    const url = `https://res.cloudinary.com/${cloudName}/image/upload/e_background_removal/${publicId}`
    return url
  }
}

function generateThumbnailUrl(publicId) {
  return `https://res.cloudinary.com/${cloudName}/image/upload/w_300,h_300,c_fill,q_auto,f_auto/${publicId}`
}

export default cloudinary
