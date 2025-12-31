'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const floatingVariants = {
  float: {
    y: [0, -20, 0],
    x: [0, 10, 0],
    rotate: [0, 5, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

interface FloatingElement {
  left: number
  top: number
  delay: number
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    // Generate random positions only on client side to avoid hydration mismatch
    const generatedElements = Array.from({ length: 20 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setElements(generatedElements)
  }, [])

  if (elements.length === 0) {
    return null
  }

  return (
    <>
      {elements.map((element, i) => (
        <motion.div
          key={i}
          className="floating-element"
          style={{
            left: `${element.left}%`,
            top: `${element.top}%`,
            animationDelay: `${element.delay}s`,
          }}
          variants={floatingVariants}
          animate="float"
        >
          <div className="floating-glow"></div>
        </motion.div>
      ))}
    </>
  )
}

