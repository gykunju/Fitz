import { motion } from 'framer-motion'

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

export default WardrobePage
