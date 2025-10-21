import { Link } from 'react-router-dom'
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

export default LandingPage
