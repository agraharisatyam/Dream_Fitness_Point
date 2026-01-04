'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { Menu, X, Sun, Moon, Lock } from 'lucide-react'

const navLinks = [
  { href: '#membership', label: 'Membership' },
  { href: '#chronicle', label: 'Chronicle' },
  { href: '#elixir-vault', label: 'Supplements' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass-effect backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="w-full px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 z-50 ml-12 sm:ml-16 lg:ml-24 xl:ml-32">
            <Image
              src="/logo.png"
              alt="Dream Fitness Point Logo"
              width={180}
              height={60}
              className="h-auto w-auto max-h-10 sm:max-h-12 object-contain"
              priority
            />
            <span className="text-white font-bold text-base sm:text-xl lg:text-2xl uppercase tracking-tight whitespace-nowrap hidden sm:inline-block">
              DREAM FITNESS POINT
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 absolute left-[52%] -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-warm-200 hover:text-gold-neon transition-colors font-medium whitespace-nowrap text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Admin & Theme Toggle */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0 mr-12 sm:mr-16 lg:mr-24 xl:mr-32">
            <Link
              href="/admin-login"
              className="flex items-center gap-1.5 px-3 py-1.5 text-gray-warm-200 hover:text-gold-neon transition-colors font-medium rounded-lg hover:bg-black-800/50 text-sm"
            >
              <Lock className="w-4 h-4" />
              <span>Admin</span>
            </Link>
            
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-black-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-gray-warm-200" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-warm-200" />
                )}
              </button>
            )}
          </div>

          {/* Mobile/Tablet Menu Button */}
          <div className="lg:hidden flex items-center gap-2 ml-auto">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-black-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-gray-warm-200" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-warm-200" />
                )}
              </button>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-cosmic-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-warm-200" />
              ) : (
                <Menu className="w-6 h-6 text-gray-warm-200" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-effect border-t border-gold-600/30"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-cosmic-300 hover:text-neon-cyan transition-colors font-medium py-2"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admin-login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 text-cosmic-300 hover:text-neon-cyan transition-colors font-medium py-2"
              >
                <Lock className="w-4 h-4" />
                <span>Admin</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
