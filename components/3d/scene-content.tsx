'use client'

import { Suspense } from 'react'
import { PerspectiveCamera, OrbitControls, Environment } from '@react-three/drei'
import dynamic from 'next/dynamic'

// Dynamically import GymModel to ensure it's only loaded client-side
const GymModel = dynamic(() => import('./gym-model'), { ssr: false })

export default function SceneContent() {
  return (
    <Suspense fallback={null}>
      <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={75} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff0080" />
      <pointLight position={[10, -10, -5]} intensity={0.5} color="#00ffff" />
      <GymModel />
      <Environment preset="sunset" />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.5}
      />
    </Suspense>
  )
}
