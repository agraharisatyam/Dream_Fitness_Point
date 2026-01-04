'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Users } from 'lucide-react'

const classes = [
  {
    name: 'Yoga Flow',
    time: '06:00 - 07:00',
    days: ['Mon', 'Wed', 'Fri'],
    instructor: 'Sarah Johnson',
    capacity: 20,
    color: 'from-gold-500 to-gold-700',
  },
  {
    name: 'HIIT Blast',
    time: '18:00 - 19:00',
    days: ['Tue', 'Thu', 'Sat'],
    instructor: 'Mike Chen',
    capacity: 25,
    color: 'from-gold-600 to-gold-neon',
  },
  {
    name: 'Zumba Party',
    time: '19:00 - 20:00',
    days: ['Mon', 'Wed', 'Fri'],
    instructor: 'Maria Garcia',
    capacity: 30,
    color: 'from-gold-700 to-gold-800',
  },
  {
    name: 'Spinning Session',
    time: '07:00 - 08:00',
    days: ['Tue', 'Thu', 'Sat'],
    instructor: 'David Lee',
    capacity: 15,
    color: 'from-gold-neon to-gold-600',
  },
]

const facilities = [
  { name: 'Cardio Zone', description: 'State-of-the-art treadmills, ellipticals, and bikes' },
  { name: 'Strength Training', description: 'Free weights, machines, and functional training area' },
  { name: 'Group Classes', description: 'Spacious studio for various group fitness classes' },
  { name: 'Locker Rooms', description: 'Premium locker facilities with showers and amenities' },
  { name: 'Nutrition Bar', description: 'Healthy snacks and supplements available' },
  { name: 'Personal Training', description: 'Dedicated spaces for one-on-one sessions' },
]

export default function Facilities() {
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
            Ritual Codex
          </h1>
          <p className="text-xl md:text-2xl text-gray-warm-200 max-w-3xl mx-auto">
            Holographic schedules and AR overlays for class previews. Your fitness ritual awaits.
          </p>
        </motion.div>

        {/* Classes Schedule */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-white">Class Schedule</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {classes.map((classItem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`glass-effect rounded-2xl p-6 bg-gradient-to-r ${classItem.color} bg-opacity-10`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{classItem.name}</h3>
                    <p className="text-gray-warm-200">{classItem.instructor}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gold-500" />
                    <span className="text-white">{classItem.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gold-600" />
                    <span className="text-white">{classItem.days.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gold-700" />
                    <span className="text-white">Capacity: {classItem.capacity}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`mt-6 w-full py-3 rounded-xl font-semibold bg-gradient-to-r ${classItem.color} text-black-950 haptic-feedback golden-glow`}
                >
                  Book Class
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-white">Our Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-effect rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold mb-3 text-white gold-gradient-text">
                  {facility.name}
                </h3>
                <p className="text-gray-warm-200">{facility.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
