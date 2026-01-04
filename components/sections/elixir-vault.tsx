'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ExternalLink } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Whey Protein Elite',
    category: 'Protein',
    price: 2499,
    description: 'Premium whey protein for muscle recovery',
    benefits: ['Muscle Recovery', 'Lean Mass', 'Energy Boost'],
    color: 'from-gold-600 to-gold-neon',
  },
  {
    id: 2,
    name: 'Creatine Monohydrate',
    category: 'Performance',
    price: 899,
    description: 'Enhance strength and power output',
    benefits: ['Strength', 'Power', 'Endurance'],
    color: 'from-gold-500 to-gold-700',
  },
  {
    id: 3,
    name: 'BCAA Complex',
    category: 'Recovery',
    price: 1499,
    description: 'Essential amino acids for faster recovery',
    benefits: ['Recovery', 'Hydration', 'Muscle Preservation'],
    color: 'from-gold-700 to-gold-800',
  },
  {
    id: 4,
    name: 'Pre-Workout Ignite',
    category: 'Energy',
    price: 1799,
    description: 'Maximum energy and focus for workouts',
    benefits: ['Energy', 'Focus', 'Performance'],
    color: 'from-gold-neon to-gold-600',
  },
]

export default function ElixirVault() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  return (
    <section id="elixir-vault" className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-900 to-black-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gold-gradient-text flex items-center justify-center gap-4">
            <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-gold-neon" />
            Elixir Vault
          </h2>
          <p className="text-xl md:text-2xl text-gray-warm-200 max-w-3xl mx-auto">
            Alchemical supplements in a zero-gravity realm. Each orb holds transformative power.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: -45 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredProduct(product.id)}
              onHoverEnd={() => setHoveredProduct(null)}
              className="relative group"
            >
              {/* 3D Orb Container */}
              <div className="relative h-80">
                {/* Glowing orb */}
                <motion.div
                  className={`absolute inset-0 rounded-full bg-gradient-to-br ${product.color} opacity-40 blur-2xl`}
                  animate={{
                    scale: hoveredProduct === product.id ? 1.2 : 1,
                    opacity: hoveredProduct === product.id ? 0.8 : 0.6,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Product card */}
                <motion.div
                  className="relative h-full glass-effect rounded-3xl p-6 flex flex-col justify-between"
                  animate={{
                    rotateY: hoveredProduct === product.id ? 10 : 0,
                    rotateX: hoveredProduct === product.id ? -5 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Category badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 text-xs font-semibold text-black-950 bg-gold-600/80 rounded-full backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>

                  {/* Product info */}
                  <div className="mt-8">
                    <h3 className="text-2xl font-bold mb-2 text-white">{product.name}</h3>
                    <p className="text-gray-warm-200 text-sm mb-4">{product.description}</p>

                    {/* Benefits */}
                    <div className="space-y-2 mb-6">
                      {product.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${product.color}`} />
                          <span className="text-sm text-gray-warm-200">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div>
                    <div className="text-3xl font-bold mb-4 gold-gradient-text">
                      ₹{product.price.toLocaleString()}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r ${product.color} text-black-950 flex items-center justify-center gap-2 haptic-feedback golden-glow`}
                    >
                      Explore <ExternalLink className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Provider links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-warm-200 mb-4">Curated from trusted partners</p>
          <div className="flex flex-wrap justify-center gap-4">
            {/* Provider logos would go here */}
            <span className="px-6 py-3 glass-effect rounded-xl text-gray-warm-200">
              Trusted Partners
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
