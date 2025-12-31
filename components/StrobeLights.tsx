'use client'

import { useEffect, useState } from 'react'

export default function StrobeLights() {
  const [isStrobing, setIsStrobing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsStrobing((prev) => !prev)
    }, 100) // Fast strobe effect

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <div className={`strobe-light strobe-top-left ${isStrobing ? 'active' : ''}`}></div>
      <div className={`strobe-light strobe-top-right ${isStrobing ? 'active' : ''}`}></div>
      <div className={`strobe-light strobe-bottom-left ${isStrobing ? 'active' : ''}`}></div>
      <div className={`strobe-light strobe-bottom-right ${isStrobing ? 'active' : ''}`}></div>
      <div className={`strobe-light strobe-center ${isStrobing ? 'active' : ''}`}></div>
    </>
  )
}

