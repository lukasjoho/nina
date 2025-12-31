'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function GlitterEffect() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const createGlitter = () => {
      if (!containerRef.current) return

      const glitter = document.createElement('div')
      glitter.className = 'glitter-particle'
      glitter.style.left = Math.random() * 100 + '%'
      glitter.style.top = Math.random() * 100 + '%'
      glitter.style.animationDelay = Math.random() * 2 + 's'
      glitter.style.animationDuration = (1 + Math.random() * 2) + 's'
      
      containerRef.current.appendChild(glitter)

      setTimeout(() => {
        glitter.remove()
      }, 3000)
    }

    const interval = setInterval(createGlitter, 200)
    return () => clearInterval(interval)
  }, [])

  return <div ref={containerRef} className="glitter-container" />
}

