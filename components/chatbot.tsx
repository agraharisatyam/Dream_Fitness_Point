'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot } from 'lucide-react'

const faqResponses: Record<string, string> = {
  membership: 'We offer flexible membership plans: 1 Month (₹700 + ₹300 setup), 3 Months (₹1999), 6 Months (₹2999), and 1 Year (₹3999). Each plan includes unique benefits!',
  timings: 'We are open 24/7 for 6-month and annual members. Basic members have access from 6 AM to 11 PM.',
  classes: 'Yes! We offer group classes including yoga, Zumba, HIIT, and spinning. Schedule varies - check our facilities page for details.',
  training: 'Personal training is available. 6-month and annual members get included sessions, or you can purchase individual sessions.',
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ text: string; isBot: boolean }>>([
    {
      text: "Hi! I'm your AI fitness assistant. How can I help you today?",
      isBot: true,
    },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = input.trim().toLowerCase()
    setMessages((prev) => [...prev, { text: input, isBot: false }])
    setInput('')

    // Simple AI response logic
    setTimeout(() => {
      let response = "I'm here to help! Could you ask about membership plans, timings, classes, or personal training?"
      
      if (userMessage.includes('membership') || userMessage.includes('plan') || userMessage.includes('price')) {
        response = faqResponses.membership
      } else if (userMessage.includes('time') || userMessage.includes('open') || userMessage.includes('hours')) {
        response = faqResponses.timings
      } else if (userMessage.includes('class') || userMessage.includes('group')) {
        response = faqResponses.classes
      } else if (userMessage.includes('train') || userMessage.includes('personal')) {
        response = faqResponses.training
      }

      setMessages((prev) => [...prev, { text: response, isBot: true }])
    }, 500)
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[500px] glass-effect rounded-2xl shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gold-600/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-gold-600 to-gold-neon rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-black-950" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Fitness Assistant</h3>
                  <p className="text-xs text-gray-warm-200">Always here to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-black-800 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-warm-200" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.isBot
                        ? 'bg-black-800/50 text-white'
                        : 'bg-gradient-to-r from-gold-600 to-gold-neon text-black-950'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gold-600/30">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 bg-black-900/50 border border-gold-600/30 rounded-xl text-white placeholder-gray-warm-200/50 focus:outline-none focus:ring-2 focus:ring-gold-neon text-sm"
                />
                <button
                  onClick={handleSend}
                  className="p-2 bg-gradient-to-r from-gold-600 to-gold-neon rounded-xl text-black-950 hover:opacity-90 transition-opacity"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.5, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 ${
          isOpen ? 'bg-black-800' : 'bg-gradient-to-r from-gold-600 to-gold-neon'
        } rounded-full shadow-lg flex items-center justify-center text-black-950 haptic-feedback golden-glow`}
        aria-label="Chat with us"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>
    </>
  )
}
