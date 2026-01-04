'use client'

import { motion } from 'framer-motion'
import { Trophy, Users, Target, Heart } from 'lucide-react'

const milestones = [
  { year: '2020', title: 'Foundation', description: 'Dream Fitness Point was born with a vision to transform lives.' },
  { year: '2021', title: 'Expansion', description: 'Added state-of-the-art equipment and expanded facilities.' },
  { year: '2022', title: 'Recognition', description: 'Awarded Best Gym of the Year by Fitness Association.' },
  { year: '2023', title: 'Innovation', description: 'Introduced AI-powered training and virtual classes.' },
  { year: '2024', title: 'Community', description: 'Reached 5000+ members and launched wellness programs.' },
  { year: '2025', title: 'Future', description: 'Continuing to innovate and inspire transformations.' },
]

const stats = [
  { icon: Users, value: '5000+', label: 'Active Members' },
  { icon: Trophy, value: '100+', label: 'Transformations' },
  { icon: Target, value: '50+', label: 'Expert Trainers' },
  { icon: Heart, value: '10+', label: 'Years Experience' },
]

export default function About() {
  return (
    <section className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-950 via-black-900 to-black-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
            Essence Core
          </h1>
          <p className="text-xl md:text-2xl text-gray-warm-200 max-w-3xl mx-auto">
            Our journey, our mission, our commitment to your transformation.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-6 text-center"
              >
                <Icon className="w-10 h-10 mx-auto mb-4 text-gold-neon" />
                <div className="text-3xl md:text-4xl font-bold mb-2 gold-gradient-text">
                  {stat.value}
                </div>
                <div className="text-gray-warm-200 text-sm">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-600 via-gold-neon to-gold-500" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-neon ring-4 ring-black-950 z-10" />

                <div className="flex-1 md:w-5/12">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-effect rounded-2xl p-6"
                  >
                    <div className="text-gold-neon font-bold text-lg mb-2">{milestone.year}</div>
                    <h3 className="text-2xl font-bold mb-3 text-white">{milestone.title}</h3>
                    <p className="text-gray-warm-200">{milestone.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
