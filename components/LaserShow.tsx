'use client'

import { useEffect, useRef } from 'react'

export default function LaserShow() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const lasers: HTMLDivElement[] = []
    const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff0080', '#00ff80', '#8000ff']

    // Create laser beams
    for (let i = 0; i < 15; i++) {
      const laser = document.createElement('div')
      laser.className = 'laser-beam'
      
      const color = colors[Math.floor(Math.random() * colors.length)]
      const startX = Math.random() * 100
      const startY = Math.random() * 100
      const angle = Math.random() * 360
      const length = 20 + Math.random() * 30
      const speed = 0.5 + Math.random() * 1
      
      laser.style.position = 'absolute'
      laser.style.width = '2px'
      laser.style.height = length + '%'
      laser.style.background = `linear-gradient(to bottom, ${color}, transparent)`
      laser.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}, 0 0 30px ${color}`
      laser.style.left = startX + '%'
      laser.style.top = startY + '%'
      laser.style.transformOrigin = 'top center'
      laser.style.transform = `rotate(${angle}deg)`
      laser.style.opacity = '0.8'
      laser.style.transition = 'opacity 0.3s'
      
      laser.dataset.angle = angle.toString()
      laser.dataset.speed = speed.toString()
      laser.dataset.startX = startX.toString()
      laser.dataset.startY = startY.toString()
      laser.dataset.color = color
      
      container.appendChild(laser)
      lasers.push(laser)
    }

    // Animation loop
    let animationFrame: number
    const animate = () => {
      lasers.forEach((laser, index) => {
        const angle = parseFloat(laser.dataset.angle || '0')
        const speed = parseFloat(laser.dataset.speed || '1')
        const startX = parseFloat(laser.dataset.startX || '0')
        const startY = parseFloat(laser.dataset.startY || '0')
        
        const newAngle = angle + speed
        laser.dataset.angle = newAngle.toString()
        
        const time = Date.now() * 0.001
        const radius = 30 + Math.sin(time + index) * 10
        const x = startX + Math.cos(time * speed + index) * radius
        const y = startY + Math.sin(time * speed + index) * radius
        
        laser.style.transform = `translate(${x - startX}%, ${y - startY}%) rotate(${newAngle}deg)`
        
        if (Math.random() > 0.95) {
          laser.style.opacity = Math.random() > 0.5 ? '0.3' : '0.9'
        }
      })
      
      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
      lasers.forEach(laser => laser.remove())
    }
  }, [])

  return <div ref={containerRef} className="laser-container" id="laserContainer" />
}

