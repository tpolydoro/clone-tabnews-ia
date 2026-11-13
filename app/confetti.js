'use client'

import { useEffect, useState } from 'react'
import Confetti from 'react-confetti'

export default function PageConfetti() {
  const [dimensions, setDimensions] = useState(null)

  useEffect(() => {
    const updateDimensions = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight })

    updateDimensions()
    window.addEventListener('resize', updateDimensions)

    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  if (!dimensions) return null

  return (
    <Confetti
      {...dimensions}
      recycle={false}
      numberOfPieces={420}
      gravity={0.28}
      tweenDuration={5000}
      colors={['#f6c945', '#ff7657', '#1f9d78', '#f4f0e6', '#1e294b']}
    />
  )
}
