'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export default function DiscoBall() {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#ff00ff" />
      <pointLight position={[-10, 10, -10]} intensity={2} color="#00ffff" />
      <pointLight position={[10, -10, 10]} intensity={2} color="#ffff00" />
      
      <mesh ref={meshRef} position={[0, 5, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={1}
          roughness={0}
          emissive="#ffffff"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Disco ball mirror pieces */}
      {Array.from({ length: 50 }).map((_, i) => {
        const angle = (i / 50) * Math.PI * 2
        const radius = 1.1
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        const z = (i % 10) * 0.2 - 1
        
        return (
          <mesh key={i} position={[x, y + 5, z]}>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#ff00ff' : i % 3 === 1 ? '#00ffff' : '#ffff00'}
              metalness={1}
              roughness={0}
            />
          </mesh>
        )
      })}
    </>
  )
}

