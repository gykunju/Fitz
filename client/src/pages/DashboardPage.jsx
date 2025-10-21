import { useEffect } from 'react'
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
      fetchItems(user.id).catch(() => {})
      fetchOutfits(user.id).catch(() => {})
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
                <div className={`${stat.color} p-4 rounded-lg text-white`}>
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

export default DashboardPage
