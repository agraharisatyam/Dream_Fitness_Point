'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('@/components/map'), { ssr: false })

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  intent: z.enum(['membership', 'training', 'general', 'other']),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ConvergencePoint() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      intent: 'general',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    // Handle form submission
    console.log(data)
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7249365996',
      href: 'tel:+917249365996',
      color: 'text-gold-500',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'dreamfitnesspoint@gmail.com',
      href: 'mailto:dreamfitnesspoint@gmail.com',
      color: 'text-gold-600',
    },
    {
      icon: MapPin,
      label: 'Address',
      value: 'Dream Fitness PointSudarshan English School, Road, Dhaniv Baug, Naka, Nala Sopara, Dhaniv, Maharashtra 401208',
      href: '#',
      color: 'text-gold-700',
    },
  ]

  return (
    <section id="contact" className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-950 to-black-900">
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
            Convergence Point
          </h2>
          <p className="text-xl md:text-2xl text-gray-warm-200 max-w-3xl mx-auto">
            Your journey starts with a conversation. Let&apos;s connect.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-effect rounded-3xl p-8">
              <h3 className="text-3xl font-bold mb-6 text-white">Send a Message</h3>

              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-center gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-green-300">Message sent successfully!</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-warm-200 mb-2">
                    Name
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-black-900/50 border border-gold-600/30 rounded-xl text-white placeholder-gray-warm-200/50 focus:outline-none focus:ring-2 focus:ring-gold-neon transition-all"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-warm-200 mb-2">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-black-900/50 border border-gold-600/30 rounded-xl text-white placeholder-gray-warm-200/50 focus:outline-none focus:ring-2 focus:ring-gold-neon transition-all"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-warm-200 mb-2">
                    Phone
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 bg-black-900/50 border border-gold-600/30 rounded-xl text-white placeholder-gray-warm-200/50 focus:outline-none focus:ring-2 focus:ring-gold-neon transition-all"
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-400">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="intent" className="block text-sm font-medium text-gray-warm-200 mb-2">
                    Inquiry Type
                  </label>
                  <select
                    {...register('intent')}
                    id="intent"
                    className="w-full px-4 py-3 bg-black-900/50 border border-gold-600/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-gold-neon transition-all"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="membership">Membership</option>
                    <option value="training">Personal Training</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-warm-200 mb-2">
                    Message
                  </label>
                  <textarea
                    {...register('message')}
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-black-900/50 border border-gold-600/30 rounded-xl text-white placeholder-gray-warm-200/50 focus:outline-none focus:ring-2 focus:ring-gold-neon transition-all resize-none"
                    placeholder="Tell us about your fitness goals..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-neon rounded-xl font-semibold text-black-950 flex items-center justify-center gap-2 haptic-feedback golden-glow"
                >
                  Send Message <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="glass-effect rounded-3xl p-8">
              <h3 className="text-3xl font-bold mb-6 text-white">Get in Touch</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <motion.a
                      key={index}
                      href={info.href}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="flex items-center gap-4 p-4 bg-black-900/30 rounded-xl hover:bg-black-900/50 transition-all group"
                    >
                      <div className={`p-3 rounded-xl bg-black-800/50 ${info.color} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-warm-200">{info.label}</p>
                        <p className="text-white font-semibold">{info.value}</p>
                      </div>
                    </motion.a>
                  )
                })}
              </div>
            </div>

            {/* Map */}
            <div className="glass-effect rounded-3xl overflow-hidden h-96">
              <MapComponent />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
