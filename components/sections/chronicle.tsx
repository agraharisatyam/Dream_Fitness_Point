'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Trophy, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { client, queries } from '@/lib/sanity/client'

interface Event {
  _id: string
  title: string
  slug: { current: string }
  date: string
  type: 'competition' | 'event' | 'story'
  description: string
  imageUrl?: string
  publishedAt: string
}

export default function Chronicle() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchEvents() {
      try {
        const data = await client.fetch(queries.events)
        setEvents(data)
      } catch (error) {
        console.error('Error fetching events:', error)
        // Fallback to empty array on error
        setEvents([])
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [])

  if (loading) {
    return (
      <section id="chronicle" className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-950 to-black-900">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-16 h-16 border-4 border-gold-neon border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-warm-200">Loading events...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="chronicle" className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-950 to-black-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
            Chronicle Hub
          </h2>
          <p className="text-xl md:text-2xl text-gray-warm-200 max-w-3xl mx-auto">
            Events, competitions, and triumphs. Your fitness journey documented.
          </p>
        </motion.div>

        {events.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-warm-200 text-xl mb-4">No events yet.</p>
            <p className="text-gray-warm-200/70">Add events from the admin dashboard at /admin</p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-600 via-gold-neon to-gold-500" />

            <div className="space-y-12">
              {events.map((event, index) => (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-neon ring-4 ring-black-950 z-10" />

                  {/* Content */}
                  <div className="flex-1 md:w-5/12">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-effect rounded-2xl p-6 group"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        {event.type === 'competition' && <Trophy className="w-5 h-5 text-gold-neon" />}
                        {event.type === 'event' && <Calendar className="w-5 h-5 text-gold-500" />}
                        {event.type === 'story' && <Users className="w-5 h-5 text-gold-600" />}
                        <span className="text-sm text-gray-warm-200 uppercase tracking-wide">
                          {event.type}
                        </span>
                        <span className="text-sm text-gray-warm-200">
                          {new Date(event.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-gold-neon transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-gray-warm-200 mb-4">{event.description}</p>
                      <Link
                        href={`/chronicle/${event.slug?.current || event._id}`}
                        className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-neon transition-colors font-semibold"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>

                  {/* Image placeholder */}
                  <div className="flex-1 md:w-1/2 h-64 rounded-2xl bg-gradient-to-br from-gold-600/20 to-gold-800/20 flex items-center justify-center overflow-hidden relative">
                    {event.imageUrl ? (
                      <Image
                        src={event.imageUrl}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-gray-warm-200">Image Preview</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            href="/chronicle"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-neon rounded-full font-semibold text-lg text-black-950 haptic-feedback golden-glow"
          >
            View All Events
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
