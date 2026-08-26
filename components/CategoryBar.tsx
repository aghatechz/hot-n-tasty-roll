'use client'

import { useState, useEffect } from 'react'
import { categories } from '@/data/menuData'

interface CategoryBarProps {
  active: string
  setActive: (v: string) => void
}

export default function CategoryBar({ active, setActive }: CategoryBarProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 220) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/60 shadow-md py-3'
          : 'bg-[#d8c3a5] border-y border-[#c5b093] py-3.5'
      }`}
    >
      <div className="max-w-[1990px] mx-auto px-4 lg:px-10 flex gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar items-center justify-start md:justify-center">
        {categories.map((c) => {
          const isActive = active === c

          if (isScrolled) {
            // Scrolled State: Ultra-sleek Luxury Serif Italic Pills matching the Section Banners
            return (
              <button
                key={c}
                onClick={() => {
                  setActive(c)
                  document.getElementById(c.replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`shrink-0 px-5 sm:px-6 py-2.5 rounded-full font-serif italic text-sm sm:text-base font-semibold transition-all duration-300 shadow-xs cursor-pointer ${
                  isActive
                    ? 'bg-black text-[#f3e0c7] shadow-xl scale-105 ring-2 ring-[#b89d75]/40'
                    : 'bg-[#d8c3a5] text-[#2c2219] hover:bg-[#c5b093] hover:scale-102 hover:text-black'
                }`}
              >
                {c}
              </button>
            )
          }

          // Initial Top State: Full-width Tan Background Strip with Elegant Italic Serif Pills
          return (
            <button
              key={c}
              onClick={() => {
                setActive(c)
                document.getElementById(c.replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`shrink-0 px-4 sm:px-5 py-2 rounded-full font-serif italic text-sm sm:text-base font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-black text-[#f3e0c7] shadow-lg scale-105 ring-1 ring-[#b89d75]/30'
                  : 'bg-transparent text-[#2c2219] hover:bg-black/10'
              }`}
            >
              {c}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
