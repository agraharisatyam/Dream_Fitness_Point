'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Twitter, Youtube, Lock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-600/30 bg-black-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="Dream Fitness Point Logo"
                width={200}
                height={70}
                className="h-auto w-auto max-h-16 object-contain"
              />
            </Link>
            <p className="text-gray-warm-200 mb-4">
              Transform your body, elevate your mind. Experience fitness reimagined.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-black-800 rounded-lg hover:bg-black-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-gray-warm-200" />
              </a>
              <a
                href="#"
                className="p-2 bg-black-800 rounded-lg hover:bg-black-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-gray-warm-200" />
              </a>
              <a
                href="#"
                className="p-2 bg-black-800 rounded-lg hover:bg-black-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-gray-warm-200" />
              </a>
              <a
                href="#"
                className="p-2 bg-black-800 rounded-lg hover:bg-black-700 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-gray-warm-200" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-warm-200 hover:text-gold-neon transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="text-gray-warm-200 hover:text-gold-neon transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-warm-200 hover:text-gold-neon transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="#membership" className="text-gray-warm-200 hover:text-gold-neon transition-colors">
                  Membership
                </Link>
              </li>
              <li>
                <Link href="/admin-login" className="flex items-center gap-2 text-gray-warm-200 hover:text-gold-neon transition-colors">
                  <Lock className="w-3 h-3" />
                  <span>Admin Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-warm-200">
              <li>+91 7249365996</li>
              <li>dreamfitnesspoint@gmail.com</li>
              <li>Dream Fitness PointSudarshan English School, Road, Dhaniv Baug, Naka, Nala Sopara, Dhaniv, Maharashtra 401208</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold-600/30 mt-8 pt-8 text-center text-gray-warm-200 text-sm">
          <p>&copy; {new Date().getFullYear()} Dream Fitness Point. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
