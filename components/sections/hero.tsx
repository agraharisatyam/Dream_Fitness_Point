'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [imageError, setImageError] = useState(false)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-black-950"
    >
      {/* Dark gym background with equipment */}
      <div className="absolute inset-0 z-0">
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-black-950 via-black-900 to-black-800 opacity-90" />
        
        {/* Gym equipment visual elements - Barbells */}
        <div className="absolute left-0 top-1/4 w-2 h-64 bg-gradient-to-b from-gold-600/20 to-transparent rotate-12" />
        <div className="absolute left-8 top-1/3 w-2 h-80 bg-gradient-to-b from-gold-600/15 to-transparent rotate-6" />
        <div className="absolute left-16 top-1/5 w-2 h-72 bg-gradient-to-b from-gold-600/10 to-transparent" />
        
        {/* Rope element */}
        <div className="absolute left-1/3 top-0 w-1 h-full bg-gradient-to-b from-transparent via-gold-600/10 to-transparent" />
        
        {/* Additional depth elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(245,158,11,0.05),transparent_50%)]" />
      </div>

      {/* Logo Overlay - Top Center */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 z-30"
      >
        <Link href="/">
          <Image
            src="/logo.png"
            alt="Dream Fitness Point Logo"
            width={280}
            height={100}
            className="h-auto w-auto max-h-24 sm:max-h-28 md:max-h-32 object-contain drop-shadow-lg"
            priority
          />
        </Link>
      </motion.div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-40 sm:pt-44 md:pt-48">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            style={{ opacity, scale }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6 lg:space-y-8"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight uppercase tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              TRANSFORM YOUR BODY AND
              <br />
              <span className="block mt-2">MIND FOR LASTING SUCCESS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-gray-warm-200 max-w-2xl leading-relaxed"
            >
              Discover a Customized Approach to Achieve Your Fitness Goals
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-4"
            >
              <Link
                href="#membership"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-neon rounded-md font-semibold text-lg text-black-950 overflow-hidden haptic-feedback golden-glow hover:shadow-2xl transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2 uppercase tracking-wide">
                  Shop Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-gold-neon to-gold-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Athlete Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[500px] lg:h-[600px] flex items-center justify-center"
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-black-800 via-black-700 to-black-900">
              {/* Fallback gradient background (always visible) */}
              <div className="absolute inset-0 bg-gradient-to-br from-black-800 via-black-700 to-black-900 z-0" />
              
              {/* Athlete Image */}
              {!imageError && (
                <div className="relative w-full h-full z-10">
                  <Image
                    src="/hero-athlete.jpg"
                    alt="Athlete showcasing fitness transformation"
                    fill
                    className="object-cover object-center"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onError={() => setImageError(true)}
                  />
                </div>
              )}
              
              {/* Dark background overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black-950/60 via-black-900/40 to-black-800/60 z-20" />
              
              {/* Subtle glow effect on the athlete */}
              <div className="absolute inset-0 bg-gradient-to-t from-black-950/40 via-transparent to-transparent z-30" />
              
              {/* Chalk dust / atmosphere effect */}
              <motion.div
                className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-white/5 blur-3xl z-40"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              
              {/* Error fallback */}
              {imageError && (
                <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
                  <p className="text-white/30 text-xs text-center px-4">
                    Image failed to load
                  </p>
                </div>
              )}
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-gold-600/20 rounded-lg rotate-12 z-30" />
            <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-gold-600/20 rounded-lg -rotate-12 z-30" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
