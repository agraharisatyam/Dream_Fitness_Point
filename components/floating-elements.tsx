'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Phone } from 'lucide-react'

export default function FloatingElements() {
  const [showWhatsApp, setShowWhatsApp] = useState(false)

  const whatsappNumber = '919876543210'
  const whatsappMessages = [
    { text: 'Hi, interested in 3-month plan', prefill: 'Hi, interested in 3-month plan' },
    { text: 'Tell me about membership', prefill: 'Tell me about membership options' },
    { text: 'Book a tour', prefill: 'I would like to book a gym tour' },
  ]

  return (
    <>
      {/* WhatsApp Floating Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        className="fixed bottom-6 right-6 z-50"
      >
        <AnimatePresence>
          {showWhatsApp && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              className="absolute bottom-20 right-0 mb-4 w-72 glass-effect rounded-2xl p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white">Quick Message</h3>
                <button
                  onClick={() => setShowWhatsApp(false)}
                  className="p-1 hover:bg-black-800 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-gray-warm-200" />
                </button>
              </div>
              <div className="space-y-2">
                {whatsappMessages.map((msg, index) => (
                  <a
                    key={index}
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg.prefill)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-black-800/50 hover:bg-black-800 rounded-lg text-sm text-white transition-colors"
                  >
                    {msg.text}
                  </a>
                ))}
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-lg text-sm text-white font-semibold text-center hover:from-green-600 hover:to-green-700 transition-colors"
                >
                  Open WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setShowWhatsApp(!showWhatsApp)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-lg flex items-center justify-center text-white haptic-feedback"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      </motion.div>

      {/* Phone Floating Button */}
      <motion.a
        href="tel:+919876543210"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.2, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-gradient-to-r from-gold-600 to-gold-neon rounded-full shadow-lg flex items-center justify-center text-black-950 haptic-feedback golden-glow"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
    </>
  )
}
