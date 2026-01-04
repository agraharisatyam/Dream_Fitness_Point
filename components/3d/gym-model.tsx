'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'

export default function GymModel() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Equipment representations */}
      <mesh position={[-3, 0.5, -2]}>
        <boxGeometry args={[1, 1, 2]} />
        <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[3, 0.5, -2]}>
        <boxGeometry args={[1, 1, 2]} />
        <meshStandardMaterial color="#764ba2" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.3, 2]}>
        <boxGeometry args={[4, 0.6, 1]} />
        <meshStandardMaterial color="#ff0080" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Pillars */}
      {[-4, 4].map((x) => (
        <mesh key={x} position={[x, 2, -4]}>
          <cylinderGeometry args={[0.3, 0.3, 4]} />
          <meshStandardMaterial color="#333" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* Ambient glow */}
      <mesh position={[0, 3, 0]}>
        <pointLight intensity={2} distance={10} color="#00ffff" />
      </mesh>
    </group>
  )
}
