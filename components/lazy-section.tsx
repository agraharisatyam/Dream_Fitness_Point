'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface LazySectionProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  threshold?: number
}

export default function LazySection({ 
  children, 
  fallback = <div className="min-h-screen" />,
  threshold = 0.1 
}: LazySectionProps) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true,
  })

  return (
    <div ref={ref}>
      {inView ? children : fallback}
    </div>
  )
}
