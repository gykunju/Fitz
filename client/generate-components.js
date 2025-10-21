/**
 * Run this script to generate all remaining component and page files
 * Usage: node generate-components.js
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const components = {
  // ========== PAGES ==========
  'src/pages/LandingPage.jsx': `import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Shirt, Heart, Zap, Shield, Smartphone } from 'lucide-react'

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-6xl font-bold mb-6">
            Your AI-Powered
            <span className="gradient-text"> Fashion Stylist</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Upload your wardrobe, get personalized outfit suggestions, and never wonder what to wear again.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup" className="btn-primary px-8 py-4 text-lg">
              Get Started Free
            </Link>
            <Link to="/login" className="btn-outline px-8 py-4 text-lg">
              Sign In
            </Link>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { icon: Sparkles, title: 'AI Outfit Generation', desc: 'Get personalized outfit suggestions for any occasion' },
            { icon: Shirt, title: 'Digital Wardrobe', desc: 'Organize all your clothes in one place' },
            { icon: Heart, title: 'Save Favorites', desc: 'Keep track of your best combinations' },
            { icon: Zap, title: 'Instant Suggestions', desc: 'Generate outfits in seconds' },
            { icon: Shield, title: 'Secure & Private', desc: 'Your data is encrypted and safe' },
            { icon: Smartphone, title: 'Works Everywhere', desc: 'PWA works on all devices, even offline' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white rounded-xl shadow-lg card-hover"
            >
              <feature.icon className="w-12 h-12 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LandingPage`,

  'src/pages/LoginPage.jsx': `import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

function LoginPage() {
  const navigate = useNavigate()
  const { signIn, loading } = useAuthStore()
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await signIn(formData)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message || 'Failed to sign in')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-purple-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Welcome Back</h1>
          <p className="text-gray-600 mb-8">Sign in to your Fitz account</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                required
                className="input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                className="input"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default LoginPage`,

  'src/pages/SignupPage.jsx': `import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

function SignupPage() {
  const navigate = useNavigate()
  const { signUp, loading } = useAuthStore()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }

    try {
      await signUp(formData)
      toast.success('Account created successfully!')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message || 'Failed to create account')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-purple-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Create Account</h1>
          <p className="text-gray-600 mb-8">Start your style journey with Fitz</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                required
                className="input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                required
                className="input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                className="input"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
              />
              <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default SignupPage`,

  'src/pages/DashboardPage.jsx': `import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useWardrobeStore } from '../store/wardrobeStore'
import { useOutfitsStore } from '../store/outfitsStore'
import { Shirt, Sparkles, Heart, Plus } from 'lucide-react'

function DashboardPage() {
  const { user } = useAuthStore()
  const { items, fetchItems } = useWardrobeStore()
  const { outfits, fetchOutfits } = useOutfitsStore()

  useEffect(() => {
    if (user) {
      fetchItems(user.id)
      fetchOutfits(user.id)
    }
  }, [user])

  const stats = [
    { label: 'Wardrobe Items', value: items.length, icon: Shirt, link: '/wardrobe', color: 'bg-blue-500' },
    { label: 'Outfits Created', value: outfits.length, icon: Sparkles, link: '/outfits', color: 'bg-purple-500' },
    { label: 'Favorites', value: outfits.filter(o => o.is_favorite).length, icon: Heart, link: '/favorites', color: 'bg-pink-500' }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">
          Welcome back, {user?.user_metadata?.name || 'Fashionista'}!
        </h1>
        <p className="text-gray-600 mb-8">Here's your style summary</p>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Link
              key={index}
              to={stat.link}
              className="bg-white rounded-xl shadow-lg p-6 card-hover"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={\`\${stat.color} p-4 rounded-lg text-white\`}>
                  <stat.icon size={32} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              to="/wardrobe"
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
            >
              <Plus size={24} className="text-primary-600" />
              <div>
                <h3 className="font-semibold">Add Clothing Item</h3>
                <p className="text-sm text-gray-600">Upload to your wardrobe</p>
              </div>
            </Link>

            <Link
              to="/generate"
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
            >
              <Sparkles size={24} className="text-primary-600" />
              <div>
                <h3 className="font-semibold">Generate Outfit</h3>
                <p className="text-sm text-gray-600">AI-powered suggestions</p>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default DashboardPage`,

  'src/pages/WardrobePage.jsx': `import { motion } from 'framer-motion'

function WardrobePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-6">My Wardrobe</h1>
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <p className="text-gray-600 mb-4">Wardrobe management coming soon!</p>
        <p className="text-sm text-gray-500">Upload and organize your clothing items here.</p>
      </div>
    </motion.div>
  )
}

export default WardrobePage`,

  'src/pages/OutfitsPage.jsx': `import { motion } from 'framer-motion'

function OutfitsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-6">My Outfits</h1>
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <p className="text-gray-600 mb-4">Your saved outfits will appear here!</p>
        <p className="text-sm text-gray-500">Generate your first outfit to get started.</p>
      </div>
    </motion.div>
  )
}

export default OutfitsPage`,

  'src/pages/GeneratePage.jsx': `import { motion } from 'framer-motion'

function GeneratePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-6">Generate Outfit</h1>
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <p className="text-gray-600 mb-4">AI outfit generation coming soon!</p>
        <p className="text-sm text-gray-500">Select mood and occasion to get outfit suggestions.</p>
      </div>
    </motion.div>
  )
}

export default GeneratePage`,

  'src/pages/FavoritesPage.jsx': `import { motion } from 'framer-motion'

function FavoritesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-6">Favorite Outfits</h1>
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <p className="text-gray-600 mb-4">Your favorite outfits will appear here!</p>
        <p className="text-sm text-gray-500">Mark outfits as favorites to save them.</p>
      </div>
    </motion.div>
  )
}

export default FavoritesPage`,

  'src/pages/ProfilePage.jsx': `import { motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore'

function ProfilePage() {
  const { user } = useAuthStore()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center text-2xl font-bold text-primary-700">
            {user?.user_metadata?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{user?.user_metadata?.name || 'User'}</h2>
            <p className="text-gray-600">{user?.email}</p>
          </div>
        </div>
        <p className="text-gray-600">Profile settings and preferences coming soon!</p>
      </div>
    </motion.div>
  )
}

export default ProfilePage`,

  'src/pages/PricingPage.jsx': `import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { pricingPlans } from '../lib/stripe'

function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-gray-600">Upgrade to unlock premium features</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={\`
                bg-white rounded-2xl shadow-xl p-8 relative
                \${plan.popular ? 'border-4 border-primary-500 scale-105' : ''}
              \`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$</
{plan.price}</span>
                <span className="text-gray-600">/{plan.interval}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.id === 'free' ? '/signup' : '/profile'}
                className={\`
                  block w-full text-center py-3 rounded-lg font-semibold transition-all
                  \${plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }
                \`}
              >
                {plan.id === 'free' ? 'Get Started' : 'Upgrade Now'}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PricingPage`
}

// Create all files
Object.entries(components).forEach(([filepath, content]) => {
  const fullPath = path.join(__dirname, filepath)
  const dir = path.dirname(fullPath)

  // Create directory if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }

  // Write file
  fs.writeFileSync(fullPath, content)
  console.log(\`✅ Created: \${filepath}\`)
})

console.log('\\n🎉 All components generated successfully!')
console.log('Run: npm run dev')
