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
            // Scrolled State (Matching Screenshots): Active category pill turns BLACK with white text
            return (
              <button
                key={c}
                onClick={() => {
                  setActive(c)
                  document.getElementById(c.replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`shrink-0 px-5 py-2.5 rounded-full font-extrabold text-xs sm:text-sm transition-all duration-200 shadow-xs cursor-pointer ${
                  isActive
                    ? 'bg-black text-white shadow-lg scale-105 ring-2 ring-black/20'
                    : 'bg-[#d8c3a5] text-[#2c2219] hover:bg-[#c5b093] hover:scale-102'
                }`}
              >
                {c}
              </button>
            )
          }

          // Initial Top State: Full-width Tan Background Strip
          return (
            <button
              key={c}
              onClick={() => {
                setActive(c)
                document.getElementById(c.replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`shrink-0 px-4 py-2 rounded-full font-extrabold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-black text-white shadow-md scale-105'
                  : 'bg-transparent text-[#2c2219] hover:bg-black/5'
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
