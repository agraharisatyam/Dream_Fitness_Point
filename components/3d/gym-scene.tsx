'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import all Three.js components to avoid SSR and React conflicts
const Canvas = dynamic(
  () => import('@react-three/fiber').then((mod) => mod.Canvas),
  { 
    ssr: false,
    loading: () => <div className="absolute inset-0 w-full h-full opacity-30 bg-gradient-to-br from-cosmic-900 to-cosmic-950" />
  }
)

const SceneContent = dynamic(() => import('./scene-content'), { 
  ssr: false,
  loading: () => null
})

export default function GymScene() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Ensure we're on client side before mounting
    if (typeof window !== 'undefined') {
      setMounted(true)
    }
  }, [])

  if (!mounted) {
    return (
      <div className="absolute inset-0 w-full h-full opacity-30 bg-gradient-to-br from-cosmic-900 to-cosmic-950" />
    )
  }

  return (
    <div className="absolute inset-0 w-full h-full opacity-30">
      <Canvas>
        <SceneContent />
      </Canvas>
    </div>
  )
}
