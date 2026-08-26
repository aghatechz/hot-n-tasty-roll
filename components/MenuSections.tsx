'use client'

import { useState, useRef, useEffect } from 'react'
import { categories, sectionItems, items } from '@/data/menuData'
import { Item } from '@/types'
import CategoryBar from './CategoryBar'
import MenuCard from './MenuCard'
import { Search, Flame, X, Plus } from 'lucide-react'

interface MenuSectionsProps {
  onSelectItem: (item: Item) => void
  onQuickAdd: (item: Item) => void
  onOpenSearch: () => void
}

const rotatingDishes = [
  'Mughlai Boti...',
  'Chicken Karahi...',
  'Peshawari Chapli Kebab...',
  'Kabuli Pulao...',
  'Chicken White Handi...',
  'Zafrani Shahi Kheer...',
  'Doodh Patti Chai...'
]

export default function MenuSections({ onSelectItem, onQuickAdd, onOpenSearch }: MenuSectionsProps) {
  const [active, setActive] = useState(categories[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Rotate dish placeholder every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % rotatingDishes.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  // Scroll Spy: Automatically highlight active category pill when section scrolls into view
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200

      for (let i = categories.length - 1; i >= 0; i--) {
        const category = categories[i]
        const element = document.getElementById(category.replaceAll(' ', '-'))
        if (element) {
          const top = element.offsetTop
          if (scrollPosition >= top) {
            setActive(category)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScrollSpy, { passive: true })
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [])

  const currentPlaceholder = `Search for ${rotatingDishes[placeholderIndex]}`

  const filteredItems = searchQuery.trim()
    ? items.filter(
        (i) =>
          i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  return (
    <>
      {/* Tan Category Navigation Strip (Sticky z-40) */}
      <CategoryBar active={active} setActive={setActive} />

      {/* Expandable Search Bar Section */}
      <div className="pt-8 pb-6 px-4 flex flex-col items-center relative z-20">
        <div
          className={`relative transition-all duration-300 ease-out ${
            isFocused || searchQuery ? 'w-full max-w-3xl' : 'w-full max-w-lg'
          }`}
        >
          {/* Main Search Pill Input */}
          <div
            className={`flex items-center bg-white border-2 rounded-full px-5 py-2.5 transition-all duration-300 ${
              isFocused || searchQuery
                ? 'border-[#b89d75] shadow-xl ring-4 ring-[#b89d75]/15 scale-[1.01]'
                : 'border-[#b89d75]/80 shadow-sm hover:border-[#b89d75]'
            }`}
          >
            <Search
              size={20}
              className={`mr-3 shrink-0 transition-colors ${
                isFocused ? 'text-[#b89d75]' : 'text-gray-400'
              }`}
            />

            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              placeholder={currentPlaceholder}
              className="w-full bg-transparent text-sm font-medium text-gray-900 focus:outline-none placeholder-gray-400 transition-all duration-500 font-sans"
            />

            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 mr-1"
              >
                <X size={16} />
              </button>
            ) : null}

            <button
              onClick={() => inputRef.current?.focus()}
              className="w-9 h-9 rounded-full bg-[#b89d75] hover:bg-[#a68b65] text-white flex items-center justify-center shadow-md transition shrink-0 cursor-pointer"
            >
              <Search size={17} />
            </button>
          </div>

          {/* Live Search Results Floating Dropdown Panel */}
          {isFocused && searchQuery.trim() !== '' && (
            <div className="absolute left-0 right-0 top-full mt-3 bg-white rounded-3xl border border-gray-200/80 shadow-2xl z-30 max-h-96 overflow-y-auto p-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
              {filteredItems.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-sm font-medium">
                  No dishes found matching &quot;{searchQuery}&quot;
                </div>
              ) : (
                filteredItems.map((item) => (
                  <div
                    key={item.id}
                    onMouseDown={() => onSelectItem(item)}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#FAF6F0] cursor-pointer border border-transparent hover:border-[#b89d75]/30 transition group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif italic font-bold text-base text-gray-900 group-hover:text-[#b89d75] transition truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-500 truncate font-sans">{item.category}</p>
                    </div>
                    <span className="font-bold text-[#b89d75] text-sm pr-2 font-sans">
                      {item.priceFormatted}
                    </span>
                    <button
                      onMouseDown={(e) => {
                        e.stopPropagation()
                        onQuickAdd(item)
                      }}
                      className="w-8 h-8 rounded-full bg-[#b89d75] text-white flex items-center justify-center shadow-sm hover:bg-[#a68b65] transition"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Menu Grid Sections with Black Header Banners (Gold Eyebrow + Serif Italic Headings) */}
      <div className="max-w-[1600px] mx-auto px-5 lg:px-10">
        {categories.map((category) => {
          const categoryItems = sectionItems[category] || items
          if (categoryItems.length === 0) return null

          return (
            <section key={category} id={category.replaceAll(' ', '-')} className="scroll-mt-24 py-8">
              {/* Dark Black Section Banner Container (Matching Screenshots Typography Hierarchy) */}
              <div className="w-full bg-black rounded-[28px] py-10 sm:py-14 mb-8 flex flex-col items-center justify-center shadow-xl relative overflow-hidden text-center">
                {/* Gold Spaced Eyebrow Subtitle (Matching rakhshindaart.com design) */}
                <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#b89d75] mb-1 font-sans">
                  AUTHENTIC DESI SELECTION
                </span>

                {/* Main Italic Serif Section Title */}
                <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl tracking-wide text-[#f3e0c7] font-normal px-4">
                  {category}
                </h2>

                {/* Ornamental Gold Scroll Accent Line */}
                <div className="flex items-center gap-3 pt-3">
                  <div className="h-[2px] w-28 bg-gradient-to-r from-transparent via-[#b89d75] to-transparent" />
                  <div className="w-2.5 h-2.5 rotate-45 border border-[#b89d75] bg-[#b89d75]/40" />
                  <div className="h-[2px] w-28 bg-gradient-to-l from-transparent via-[#b89d75] to-transparent" />
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {categoryItems.map((item, index) => (
                  <MenuCard
                    item={item}
                    index={index}
                    key={`${category}-${item.id}-${index}`}
                    onSelectItem={onSelectItem}
                    onQuickAdd={onQuickAdd}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
