'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Lock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function AdminLoginPage() {
  const router = useRouter()

  const handleGoToAdmin = () => {
    router.push('/admin')
  }

  return (
    <div className="min-h-screen bg-black-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        <div className="glass-effect rounded-lg p-8 space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="p-4 bg-gradient-to-br from-gold-600/20 to-gold-neon/20 rounded-full">
              <Lock className="w-8 h-8 text-gold-neon" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
            <p className="text-gray-warm-200">
              Access the content management system
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-black-800/50 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-warm-200">
              <strong className="text-white">Note:</strong> You need to be signed in with a Sanity account that has access to this project.
            </p>
            <p className="text-xs text-gray-warm-200/80">
              If you don&apos;t have access, contact the project administrator.
            </p>
          </div>

          {/* Button */}
          <motion.button
            onClick={handleGoToAdmin}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full px-6 py-4 bg-gradient-to-r from-gold-600 to-gold-neon rounded-lg font-semibold text-black-950 flex items-center justify-center gap-2 hover:shadow-lg transition-all golden-glow"
          >
            <span>Go to Admin Panel</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          {/* Back to Home */}
          <div className="text-center">
            <Link
              href="/"
              className="text-sm text-gray-warm-200 hover:text-gold-neon transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

