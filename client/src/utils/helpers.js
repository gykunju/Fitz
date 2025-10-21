// Format date
export const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

// Validate email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate password (min 8 chars, 1 uppercase, 1 lowercase, 1 number)
export const isValidPassword = (password) => {
  return password.length >= 8
}

// Get password strength
export const getPasswordStrength = (password) => {
  let strength = 0
  if (password.length >= 8) strength++
  if (password.length >= 12) strength++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/[^a-zA-Z\d]/.test(password)) strength++

  if (strength <= 2) return 'weak'
  if (strength <= 3) return 'medium'
  return 'strong'
}

// Truncate text
export const truncate = (text, length = 50) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

// Debounce function
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

// Get file extension
export const getFileExtension = (filename) => {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2)
}

// Check if image file
export const isImageFile = (file) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']
  return validTypes.includes(file.type)
}

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

// Get initials from name
export const getInitials = (name) => {
  if (!name) return ''
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

// Color utilities
export const getContrastColor = (hexColor) => {
  // Convert hex to RGB
  const r = parseInt(hexColor.slice(1, 3), 16)
  const g = parseInt(hexColor.slice(3, 5), 16)
  const b = parseInt(hexColor.slice(5, 7), 16)

  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance > 0.5 ? '#000000' : '#FFFFFF'
}

// Category helpers
export const categoryColors = {
  top: '#3b82f6', // blue
  bottom: '#8b5cf6', // purple
  shoes: '#ec4899', // pink
  accessory: '#f59e0b', // amber
  outerwear: '#10b981' // green
}

export const getCategoryColor = (category) => {
  return categoryColors[category] || '#6b7280'
}

// Mood/Event helpers
export const moods = [
  { value: 'casual', label: 'Casual', emoji: '😊' },
  { value: 'professional', label: 'Professional', emoji: '💼' },
  { value: 'party', label: 'Party', emoji: '🎉' },
  { value: 'romantic', label: 'Romantic', emoji: '💕' },
  { value: 'athletic', label: 'Athletic', emoji: '🏃' },
  { value: 'elegant', label: 'Elegant', emoji: '✨' }
]

export const events = [
  { value: 'work', label: 'Work' },
  { value: 'date', label: 'Date Night' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'interview', label: 'Job Interview' },
  { value: 'party', label: 'Party' },
  { value: 'brunch', label: 'Brunch' },
  { value: 'gym', label: 'Gym' },
  { value: 'travel', label: 'Travel' },
  { value: 'casual', label: 'Casual Outing' }
]

export const seasons = [
  { value: 'spring', label: 'Spring', emoji: '🌸' },
  { value: 'summer', label: 'Summer', emoji: '☀️' },
  { value: 'fall', label: 'Fall', emoji: '🍂' },
  { value: 'winter', label: 'Winter', emoji: '❄️' },
  { value: 'all', label: 'All Season', emoji: '🌍' }
]

// Local storage helpers
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from localStorage:', error)
    }
  },

  clear: () => {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  }
}

export default {
  formatDate,
  formatCurrency,
  isValidEmail,
  isValidPassword,
  getPasswordStrength,
  truncate,
  debounce,
  generateId,
  getFileExtension,
  isImageFile,
  formatFileSize,
  getInitials,
  getContrastColor,
  getCategoryColor,
  moods,
  events,
  seasons,
  storage
}
