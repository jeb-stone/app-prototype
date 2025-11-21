'use client'

import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Brain, Clock, Heart } from 'lucide-react'

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: 'Discipline',
      subtitle: 'Master Your Trading Strategy',
      description: 'Learn to stick to proven trading rules and strategies, avoiding impulsive decisions that lead to losses. Discipline is the foundation of consistent profitability.',
      icon: Brain,
      gradient: 'from-brand-green to-brand-green-dark',
      bgColor: 'bg-green-50'
    },
    {
      id: 2,
      title: 'Patience',
      subtitle: 'Wait for the Right Opportunities',
      description: 'Develop the patience to wait for high-probability setups. Quality over quantity - the best traders know when NOT to trade.',
      icon: Clock,
      gradient: 'from-brand-navy to-brand-navy-dark',
      bgColor: 'bg-blue-50'
    },
    {
      id: 3,
      title: 'Emotional Control',
      subtitle: 'Trade with a Clear Mind',
      description: 'Control fear and greed to make rational decisions. Emotional trading is the enemy of consistent profits.',
      icon: Heart,
      gradient: 'from-brand-accent to-brand-accent-dark',
      bgColor: 'bg-emerald-50'
    }
  ]

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className={`absolute inset-0 ${slides[currentSlide].bgColor} transition-all duration-1000`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Icon */}
          <div className="mb-8 animate-fade-in">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${slides[currentSlide].gradient} shadow-2xl`}>
              {slides[currentSlide].icon && React.createElement(slides[currentSlide].icon, { size: 50 })}
            </div>
          </div>

          {/* Title and Subtitle */}
          <div className="mb-8 animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-bold text-brand-navy mb-4">
              {slides[currentSlide].title}
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600  font-medium mb-6">
              {slides[currentSlide].subtitle}
            </h2>
            <p className="text-lg text-gray-700  max-w-3xl mx-auto leading-relaxed">
              {slides[currentSlide].description}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-up">
            <button 
              className="bg-brand-green text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-green-dark transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              style={{ backgroundColor: '#006838', color: 'white' }}
            >
              Start Your Journey
            </button>
            <button 
              className="bg-white border-2 text-brand-navy px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-navy hover:text-white transition-all duration-200 shadow-md hover:shadow-lg"
              style={{ backgroundColor: 'white', color: '#003F51', borderColor: '#003F51' }}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-lg transition-all duration-200 z-20"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', color: '#003F51' }}
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-lg transition-all duration-200 z-20"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', color: '#003F51' }}
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide
                ? 'bg-brand-navy w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div
          className="h-full bg-gradient-to-r from-brand-green to-brand-accent transition-all duration-5000 ease-linear"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  )
}

export default HeroCarousel
