'use client'

import { useState } from 'react'
import { MapPin, Phone, Search, ShoppingBag, Menu as MenuIcon, X, ChevronRight, MessageCircle } from 'lucide-react'

interface HeaderProps {
  cartCount: number
  orderType: 'delivery' | 'pickup'
  selectedLocation: string
  onOpenCart: () => void
  onOpenSearch: () => void
  onOpenLocation: () => void
}

export default function Header({
  cartCount,
  orderType,
  selectedLocation,
  onOpenCart,
  onOpenSearch,
  onOpenLocation
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200/70 relative z-40">
      <div className="max-w-[1990px] mx-auto px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between min-h-[72px]">
        {/* Left Side: Delivery Pill + Phone Pill */}
        <div className="flex items-center gap-3 order-1">
          {/* Location Capsule Button */}
          <button
            onClick={onOpenLocation}
            className="flex items-center gap-2.5 bg-[#f3f4f6] hover:bg-[#FAF6F0] border border-gray-200/60 rounded-full pl-1.5 pr-3 py-1 shadow-xs transition group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gray-200/90 group-hover:bg-[#b89d75]/20 flex items-center justify-center text-gray-900 group-hover:text-[#b89d75] transition shrink-0">
              <MapPin size={16} />
            </div>
            <div className="text-left leading-tight pr-1">
              <span className="block text-[9px] font-black uppercase tracking-wider text-gray-800">
                {orderType === 'delivery' ? 'DELIVERY' : 'PICK-UP'}
              </span>
              <span className="block text-xs font-black text-gray-900 group-hover:text-[#b89d75] transition max-w-[120px] sm:max-w-[150px] truncate">
                {selectedLocation}
              </span>
            </div>
            <ChevronRight size={16} className="text-gray-500 group-hover:text-[#b89d75] transition shrink-0" />
          </button>

          {/* Phone Number Capsule Button */}
          <a
            href="tel:+923390728426"
            className="hidden lg:flex items-center gap-2.5 bg-[#f3f4f6] hover:bg-gray-200 border border-gray-200/60 rounded-full pl-1.5 pr-4 py-1 text-gray-900 transition font-bold text-xs"
          >
            <div className="w-8 h-8 rounded-full bg-gray-200/90 flex items-center justify-center text-gray-900 shrink-0">
              <Phone size={15} />
            </div>
            <span>+923390728426</span>
          </a>
        </div>

        {/* Center: Circular Logo Badge hanging down into Hero */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1.5 z-50">
          <div className="relative group cursor-pointer">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 shadow-lg border border-gray-200/80 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <img
                src="https://assets.indolj.io/upload/1749891712-Pathan.jpg"
                alt="Pathan Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Blog, Search, Cart, Menu */}
        <div className="flex items-center gap-2.5 order-2">
          {/* Blog Pill */}
          <button
            onClick={() => alert('Blog page coming soon!')}
            className="hidden sm:block rounded-full bg-[#f3f4f6] hover:bg-gray-200 px-4 py-2 font-bold text-xs text-gray-800 transition"
          >
            Blog
          </button>

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="rounded-full bg-[#f3f4f6] p-2.5 hover:bg-gray-200 text-gray-700 transition"
            title="Search dishes"
          >
            <Search size={18} />
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="rounded-full bg-[#f3f4f6] p-2.5 hover:bg-[#FAF6F0] text-gray-700 transition relative"
            title="View Order Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 w-5 h-5 rounded-full bg-[#b89d75] text-white text-[11px] font-bold flex items-center justify-center shadow animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full bg-[#f3f4f6] p-2.5 text-gray-700 hover:bg-gray-200 transition"
          >
            {mobileMenuOpen ? <X size={19} /> : <MenuIcon size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-5 pb-4 pt-3 flex flex-col gap-3 text-sm font-medium border-t border-gray-100 bg-white">
          <button
            onClick={() => {
              onOpenLocation()
              setMobileMenuOpen(false)
            }}
            className="flex items-center gap-2 py-2 text-gray-700"
          >
            <MapPin size={17} className="text-[#b89d75]" />
            <span>
              {orderType.toUpperCase()}: {selectedLocation}
            </span>
          </button>
          <a href="tel:+923390728426" className="flex items-center gap-2 py-2 text-gray-700">
            <Phone size={17} className="text-[#b89d75]" />
            <span>+923390728426</span>
          </a>
          <button
            onClick={() => {
              alert('Blog')
              setMobileMenuOpen(false)
            }}
            className="flex items-center gap-2 py-2 text-gray-700"
          >
            <span>Blog</span>
          </button>
        </div>
      )}
    </header>
  )
}
