'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const transformations = [
  {
    name: 'Raj Kumar',
    before: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    duration: '6 months',
    weight: '120kg → 85kg',
    quote: 'Dream Fitness Point changed my life completely!',
  },
  {
    name: 'Priya Sharma',
    before: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=600',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    duration: '4 months',
    weight: '75kg → 62kg',
    quote: 'The best decision I ever made for my health!',
  },
  {
    name: 'Amit Patel',
    before: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    duration: '8 months',
    weight: '95kg → 78kg',
    quote: 'Incredible support and amazing results!',
  },
]

export default function Transformations() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)

  const current = transformations[currentIndex]

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % transformations.length)
    setSliderPosition(50)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + transformations.length) % transformations.length)
    setSliderPosition(50)
  }

  return (
    <section className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-900 to-black-950">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
            Transformation Stories
          </h2>
          <p className="text-xl md:text-2xl text-gray-warm-200">
            Real results from real members. Be inspired.
          </p>
        </motion.div>

        <div className="relative">
          {/* Before/After Slider */}
          <div className="relative h-[600px] rounded-3xl overflow-hidden glass-effect">
            {/* Before Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${current.before})` }}
            />

            {/* After Image with slider */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${current.after})`,
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
              }}
            />

            {/* Slider Control */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="flex gap-1">
                  <ChevronLeft className="w-4 h-4 text-black-950" />
                  <ChevronRight className="w-4 h-4 text-black-950" />
                </div>
              </div>
            </div>

            {/* Mouse/Touch Handler */}
            <div
              className="absolute inset-0 z-5 cursor-ew-resize"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const x = e.clientX - rect.left
                const percentage = (x / rect.width) * 100
                setSliderPosition(Math.max(0, Math.min(100, percentage)))
              }}
              onTouchMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const x = e.touches[0].clientX - rect.left
                const percentage = (x / rect.width) * 100
                setSliderPosition(Math.max(0, Math.min(100, percentage)))
              }}
            />

            {/* Labels */}
            <div className="absolute top-4 left-4 px-4 py-2 bg-black/50 rounded-lg text-white font-semibold backdrop-blur-sm">
              Before
            </div>
            <div className="absolute top-4 right-4 px-4 py-2 bg-black/50 rounded-lg text-white font-semibold backdrop-blur-sm">
              After
            </div>
          </div>

          {/* Transformation Info */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 glass-effect rounded-2xl p-6 text-center"
          >
            <h3 className="text-3xl font-bold mb-4 text-white">{current.name}</h3>
            <div className="flex flex-wrap justify-center gap-6 mb-4 text-gray-warm-200">
              <span className="gold-gradient-text font-semibold">{current.duration}</span>
              <span className="gold-gradient-text font-semibold">{current.weight}</span>
            </div>
            <p className="text-xl text-gray-warm-200 italic">&ldquo;{current.quote}&rdquo;</p>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 glass-effect rounded-full hover:bg-black-800 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex gap-2">
              {transformations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index)
                    setSliderPosition(50)
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-gold-neon w-8'
                      : 'bg-black-700 hover:bg-black-600'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 glass-effect rounded-full hover:bg-black-800 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
