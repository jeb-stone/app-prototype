'use client'

import { useState, useEffect } from 'react'
import HeroCarousel from '@/components/HeroCarousel'
import SplashPage from '@/components/SplashPage'

export default function Home() {
  const [showSplash, setShowSplash] = useState(false)

  useEffect(() => {
    // Show splash page after a short delay
    const timer = setTimeout(() => {
      setShowSplash(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <HeroCarousel />
      <SplashPage 
        isOpen={showSplash} 
        onClose={() => setShowSplash(false)} 
      />
    </>
  )
}
