'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const heroSlides = [
  {
    id: 1,
    title: 'Special Crispy Jumbo Rolls',
    subtitle: 'Original Hot N Tasty Roll • Malir 15, Karachi',
    image: '/menu/shapatar-special-jumbo-roll.png'
  },
  {
    id: 2,
    title: 'BBQ, Broast & Karahi',
    subtitle: 'Charcoal Grills, Crispy Broast & Hot Karahi',
    image: '/menu/chicken-karahi.jpg'
  },
  {
    id: 3,
    title: 'Zinger Burgers & Deals',
    subtitle: '26+ Discounted Deals & Family BBQ Platters',
    image: '/menu/deal-01.png'
  }
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const slide = heroSlides[currentSlide]

  return (
    <section className="relative mx-2 sm:mx-4 lg:mx-6 mt-3 sm:mt-6 mb-3 sm:mb-6">
      {/* Main Banner Container */}
      <div className="relative h-[420px] sm:h-[600px] lg:h-[calc(100vh-100px)] min-h-[400px] max-h-[840px] overflow-hidden rounded-[28px] sm:rounded-[44px] shadow-xl bg-[#1A0505] border-2 border-[#FEBC01]/40 group">
        {/* Background Image */}
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover opacity-85 transition-all duration-700 ease-out"
        />

        {/* Rich Red-Tinted Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#240304]/90 via-[#590406]/45 to-transparent" />

        {/* Banner Content */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 px-12 sm:px-20 text-white max-w-2xl space-y-2 sm:space-y-3">
          <span className="text-[#FEBC01] font-extrabold text-[10px] sm:text-sm tracking-widest uppercase block drop-shadow">
            {slide.subtitle}
          </span>
          <h1 className="font-serif italic text-3xl sm:text-6xl lg:text-8xl font-normal tracking-tight text-[#FFFDF8] leading-none drop-shadow-md">
            {slide.title}
          </h1>

          {/* Ornamental Red & Yellow Scroll Line */}
          <div className="flex items-center gap-2.5 pt-1.5 sm:pt-2">
            <div className="h-[2.5px] w-16 sm:w-24 bg-gradient-to-r from-[#FEBC01] to-transparent" />
            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rotate-45 border border-[#FEBC01] bg-[#B80507]" />
            <div className="h-[2.5px] w-8 sm:w-12 bg-gradient-to-l from-[#FEBC01] to-transparent" />
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#B80507]/75 hover:bg-[#FEBC01] text-white hover:text-[#1A0505] backdrop-blur-md shadow-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
        >
          <ChevronLeft size={20} className="sm:hidden" />
          <ChevronLeft size={24} className="hidden sm:block" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#B80507]/75 hover:bg-[#FEBC01] text-white hover:text-[#1A0505] backdrop-blur-md shadow-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
        >
          <ChevronRight size={20} className="sm:hidden" />
          <ChevronRight size={24} className="hidden sm:block" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 cursor-pointer ${currentSlide === idx
                  ? 'w-6 sm:w-8 h-2 sm:h-2.5 rounded-full bg-[#FEBC01] shadow'
                  : 'w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-white/60 hover:bg-[#FEBC01]/80'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
