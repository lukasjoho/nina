'use client'

import { useEffect, useRef } from 'react'

export default function DiscoBallCSS() {
  const discoBallRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!discoBallRef.current) return

    const discoBall = discoBallRef.current
    const t = 1
    const radius = 75  // Größer für größere Kugel
    const squareSize = 9  // Größere Quadrate
    const prec = 19.55
    const fuzzy = 0.001
    const inc = (Math.PI - fuzzy) / prec

    function randomColor(type: string) {
      let c: number
      if (type === 'bright') {
        c = randomNumber(130, 255)
      } else {
        c = randomNumber(110, 190)
      }
      return `rgb(${c},${c},${c})`
    }

    function randomNumber(min: number, max: number) {
      return Math.floor(Math.random() * (max - min + 1)) + min
    }

    // Clear any existing squares
    const existingSquares = discoBall.querySelectorAll('.square')
    existingSquares.forEach(square => square.remove())

    for (let t = fuzzy; t < Math.PI; t += inc) {
      const z = radius * Math.cos(t)
      const currentRadius = Math.abs((radius * Math.cos(0) * Math.sin(t)) - (radius * Math.cos(Math.PI) * Math.sin(t))) / 2.5
      const circumference = Math.abs(2 * Math.PI * currentRadius)
      const squaresThatFit = Math.floor(circumference / squareSize)
      const angleInc = (Math.PI * 2 - fuzzy) / squaresThatFit
      
      for (let i = angleInc / 2 + fuzzy; i < Math.PI * 2; i += angleInc) {
        const square = document.createElement('div')
        const squareTile = document.createElement('div')
        
        squareTile.style.width = squareSize + 'px'
        squareTile.style.height = squareSize + 'px'
        squareTile.style.transformOrigin = '0 0 0'
        squareTile.style.webkitTransformOrigin = '0 0 0'
        squareTile.style.webkitTransform = `rotate(${i}rad) rotateY(${t}rad)`
        squareTile.style.transform = `rotate(${i}rad) rotateY(${t}rad)`
        
        if ((t > 1.3 && t < 1.9) || (t < -1.3 && t > -1.9)) {
          squareTile.style.backgroundColor = randomColor('bright')
        } else {
          squareTile.style.backgroundColor = randomColor('any')
        }
        
        square.appendChild(squareTile)
        square.className = 'square'
        squareTile.style.webkitAnimation = 'reflect 2s linear infinite'
        squareTile.style.webkitAnimationDelay = String(randomNumber(0, 20) / 10) + 's'
        squareTile.style.animation = 'reflect 2s linear infinite'
        squareTile.style.animationDelay = String(randomNumber(0, 20) / 10) + 's'
        squareTile.style.backfaceVisibility = 'hidden'
        
        const x = radius * Math.cos(i) * Math.sin(t)
        const y = radius * Math.sin(i) * Math.sin(t)
        // Anpassung für größere Kugel - zentrieren bei 75px statt 50px
        square.style.webkitTransform = `translateX(${Math.ceil(x)}px) translateY(${y}px) translateZ(${z}px)`
        square.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px)`
        
        discoBall.appendChild(square)
      }
    }
  }, [])

  return (
    <>
      <div id="discoBallLight"></div>
      <div id="discoBall" ref={discoBallRef}>
        <div id="discoBallMiddle"></div>
      </div>
    </>
  )
}

