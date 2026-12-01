'use client'

import { useState, useEffect } from 'react'
import { categories as defaultCategories } from '@/data/menuData'

interface CategoryBarProps {
  active: string
  setActive: (v: string) => void
  categories?: string[]
}

export default function CategoryBar({
  active,
  setActive,
  categories = defaultCategories
}: CategoryBarProps) {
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
          ? 'bg-white/95 backdrop-blur-md border-b-2 border-[#FEBC01]/60 shadow-md py-3'
          : 'bg-[#FEBC01] border-y-2 border-[#B80507]/30 py-3.5 shadow-sm'
      }`}
    >
      <div className="max-w-[1990px] mx-auto px-4 lg:px-10 flex gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar items-center justify-start">
        {categories.map((c) => {
          const isActive = active === c

          if (isScrolled) {
            return (
              <button
                key={c}
                onClick={() => {
                  setActive(c)
                  document.getElementById(c.replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`shrink-0 px-5 sm:px-6 py-2.5 rounded-full font-serif italic text-sm sm:text-base font-semibold transition-all duration-300 shadow-xs cursor-pointer ${
                  isActive
                    ? 'bg-[#B80507] text-[#FEBC01] shadow-xl scale-105 ring-2 ring-[#FEBC01]'
                    : 'bg-[#FFF3CC] text-[#7A0305] hover:bg-[#FEBC01] hover:scale-102 hover:text-[#1A0505]'
                }`}
              >
                {c}
              </button>
            )
          }

          return (
            <button
              key={c}
              onClick={() => {
                setActive(c)
                document.getElementById(c.replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`shrink-0 px-4 sm:px-5 py-2 rounded-full font-serif italic text-sm sm:text-base font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#B80507] text-[#FEBC01] shadow-lg scale-105 ring-2 ring-white/50'
                  : 'bg-transparent text-[#2A0505] hover:bg-[#B80507]/15 hover:text-[#7A0305]'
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
