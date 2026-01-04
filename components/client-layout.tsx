'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/navigation/navbar'

// Defer non-critical components until after initial load
const FloatingElements = dynamic(() => import('@/components/floating-elements'), { 
  ssr: false,
  loading: () => null,
})

const Chatbot = dynamic(() => import('@/components/chatbot'), { 
  ssr: false,
  loading: () => null,
})

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <>
      <Navbar />
      {children}
      {mounted && (
        <>
          <FloatingElements />
          <Chatbot />
        </>
      )}
    </>
  )
}
