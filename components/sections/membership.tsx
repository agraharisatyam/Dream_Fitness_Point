'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Sparkles, Zap, Crown, Rocket } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const plans = [
  {
    id: '1-month',
    name: '1 Month Orbit',
    price: 700,
    ignitionFee: 300,
    duration: '1 month',
    icon: Sparkles,
    color: 'from-gold-600 to-gold-neon',
    glowColor: 'rgba(255, 170, 0, 0.3)',
    features: [
      'Full gym access',
      'Basic equipment training',
      'Locker facility',
      'Monthly fitness assessment',
    ],
    badge: 'Entry Spark',
    description: 'Your journey begins here',
  },
  {
    id: '3-months',
    name: '3 Months Cluster',
    price: 1999,
    duration: '3 months',
    icon: Zap,
    color: 'from-gold-500 to-gold-700',
    glowColor: 'rgba(245, 158, 11, 0.3)',
    features: [
      'Everything in 1 Month',
      'Virtual trainer teasers',
      'Nutrition consultation',
      'Group classes access',
      'Progress tracking app',
    ],
    badge: 'Synergy Badge',
    description: 'Unlock hidden perks',
    popular: true,
  },
  {
    id: '6-months',
    name: '6 Months Nebula',
    price: 2999,
    duration: '6 months',
    icon: Rocket,
    color: 'from-gold-700 to-gold-800',
    glowColor: 'rgba(217, 119, 6, 0.3)',
    features: [
      'Everything in 3 Months',
      'Personal training sessions (2/month)',
      'Priority class booking',
      'Supplement discounts (15%)',
      '24/7 access',
      'Body composition analysis',
    ],
    badge: 'Value Vortex',
    description: 'Maximum value unlocked',
  },
  {
    id: '1-year',
    name: '1 Year Galaxy',
    price: 3999,
    duration: '12 months',
    icon: Crown,
    color: 'from-gold-neon via-gold-600 to-gold-500',
    glowColor: 'rgba(255, 170, 0, 0.4)',
    features: [
      'Everything in 6 Months',
      'Unlimited personal training',
      'VIP lounge access',
      'Supplement discounts (25%)',
      'Guest passes (4/year)',
      'Loyalty rewards program',
      'Annual health check-up',
      'Priority support',
    ],
    badge: 'Epic Core',
    description: 'The ultimate transformation',
    epic: true,
  },
]

export default function Membership() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null)

  return (
    <section id="membership" className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black-950 via-black-900 to-black-950">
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
            Membership Odyssey
          </h2>
          <p className="text-xl md:text-2xl text-gray-warm-200 max-w-3xl mx-auto">
            Choose your pathway to transformation. Each orbit offers unique constellations of benefits.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            const isSelected = selectedPlan === plan.id
            const isHovered = hoveredPlan === plan.id

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onHoverStart={() => setHoveredPlan(plan.id)}
                onHoverEnd={() => setHoveredPlan(null)}
                onClick={() => setSelectedPlan(isSelected ? null : plan.id)}
                className="relative group cursor-pointer"
              >
                {/* Glow effect */}
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${plan.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
                  animate={{
                    opacity: isHovered ? 0.7 : 0,
                    scale: isHovered ? 1.05 : 1,
                  }}
                />

                {/* Card */}
                <div
                  className={`relative glass-effect rounded-3xl p-8 h-full transition-all duration-500 border border-gold-600/30 ${
                    isSelected ? 'ring-2 ring-gold-neon scale-105' : ''
                  } ${plan.popular ? 'ring-2 ring-gold-600' : ''} ${
                    plan.epic ? 'ring-2 ring-gold-neon' : ''
                  }`}
                >
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`px-4 py-2 rounded-full bg-gradient-to-r ${plan.color} text-white text-sm font-bold`}
                    >
                      {plan.badge}
                    </div>
                    <Icon
                      className={`w-8 h-8 bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}
                    />
                  </div>

                  {/* Plan name */}
                    <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                    <p className="text-gray-warm-200 mb-6 text-sm">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-white">
                        {formatCurrency(plan.price)}
                      </span>
                      {plan.ignitionFee && (
                        <span className="text-cosmic-400 text-sm">
                          + {formatCurrency(plan.ignitionFee)} setup
                        </span>
                      )}
                    </div>
                    <p className="text-gray-warm-200 text-sm mt-1">{plan.duration}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                        className="flex items-start gap-3 text-cosmic-300"
                      >
                        <Check className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-warm-200">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-4 rounded-xl font-semibold bg-gradient-to-r ${plan.color} text-black-950 haptic-feedback golden-glow`}
                  >
                    Select Pathway
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Selected Plan Details */}
        <AnimatePresence>
          {selectedPlan && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="glass-effect rounded-3xl p-8 max-w-4xl mx-auto"
            >
              <h3 className="text-3xl font-bold mb-4 gold-gradient-text text-center">
                {plans.find((p) => p.id === selectedPlan)?.name}
              </h3>
              <p className="text-center text-gray-warm-200 mb-8">
                {plans.find((p) => p.id === selectedPlan)?.description}
              </p>
              {/* ROI Calculator or AR Preview would go here */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
