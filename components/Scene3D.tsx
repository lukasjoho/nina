'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import DiscoBall from './DiscoBall'

export default function Scene3D() {
  return (
    <div className="scene-3d-container">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <Suspense fallback={null}>
          <DiscoBall />
        </Suspense>
      </Canvas>
    </div>
  )
}

