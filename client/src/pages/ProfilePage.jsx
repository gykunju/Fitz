import { motion } from 'framer-motion'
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

export default ProfilePage
