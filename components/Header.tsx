'use client'

import { useState } from 'react'
import { MapPin, Phone, Search, ShoppingBag, Menu, X, ChevronRight } from 'lucide-react'
import { Branch } from '@/types'

interface HeaderProps {
  cartCount: number
  location?: string
  selectedLocation?: string
  orderType: 'delivery' | 'pickup'
  branches?: Branch[]
  onOpenCart: () => void
  onOpenLocation: () => void
  onOpenSearch: () => void
}

export default function Header({
  cartCount,
  location,
  selectedLocation,
  orderType,
  branches = [],
  onOpenCart,
  onOpenLocation,
  onOpenSearch
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const displayLocation = selectedLocation || location || 'Malir 15, Muhabbat Nagar, Karachi'

  return (
    <header className="relative z-40 bg-[#FFF6CC] border-b-2 border-[#FEBC01]/60 shadow-xs font-sans">
      <div className="max-w-[1600px] mx-auto px-2.5 sm:px-6 lg:px-10 h-16 sm:h-20 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4 relative">

        {/* Left Side: Delivery / Pick-Up Location Pill & Phone Order Desk */}
        <div className="min-w-0 max-w-full justify-self-start flex items-center gap-1.5 sm:gap-2">
          {/* Location Pill Button */}
          <button
            onClick={onOpenLocation}
            className="min-w-0 max-w-full flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3.5 py-1 rounded-full border border-[#FEBC01]/70 bg-white hover:border-[#B80507] hover:bg-[#FFF8E1] transition-all shadow-xs group cursor-pointer h-9 sm:h-10"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#FFF3CC] group-hover:bg-[#B80507] group-hover:text-[#FEBC01] text-[#B80507] flex items-center justify-center transition-colors shrink-0">
              <MapPin size={12} />
            </div>

            <div className="min-w-0 flex-1 text-left leading-tight">
              <span className="hidden md:block text-[8.5px] font-extrabold uppercase tracking-widest text-[#B80507]/70">
                {orderType === 'delivery' ? 'DELIVERY' : 'PICK-UP'}
              </span>
              <span className="block text-[11px] sm:text-xs font-bold text-gray-900 truncate sm:max-w-[170px]">
                {displayLocation}
              </span>
            </div>

            <ChevronRight size={12} className="shrink-0 text-[#B80507]/60 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Phone Order Desk Button */}
          <a
            href="tel:+923128456850"
            className="hidden lg:flex items-center gap-2 px-2.5 sm:px-3.5 py-1 rounded-full border border-[#FEBC01]/70 bg-white hover:border-[#B80507] hover:bg-[#FFF8E1] text-gray-900 transition-all shadow-xs cursor-pointer h-9 sm:h-10 group shrink-0"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#FFF3CC] group-hover:bg-[#B80507] group-hover:text-[#FEBC01] text-[#B80507] flex items-center justify-center transition-colors shrink-0">
              <Phone size={12} />
            </div>

            <div className="text-left leading-tight">
              <span className="block text-[8.5px] font-extrabold uppercase tracking-widest text-[#B80507]/70">
                ORDER DESK
              </span>
              <span className="block text-[11px] sm:text-xs font-bold text-gray-900 tracking-tight">
                0312-8456850
              </span>
            </div>
          </a>
        </div>

        {/* Center: Circular Brand Badge with Hot N Tasty Roll Logo */}
        <div className="justify-self-center relative z-50 shrink-0">
          <a
            href="#"
            aria-label="Hot N Tasty Roll Home"
            className="w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 sm:translate-y-2 lg:translate-y-3 rounded-full bg-white border-[2.5px] sm:border-[3px] border-[#B80507] ring-2 ring-[#FEBC01] shadow-xl flex items-center justify-center p-1 hover:scale-105 transition-transform cursor-pointer overflow-hidden"
          >
            <img
              src="/logo-circle.png"
              alt="Hot N Tasty Roll Logo"
              className="w-full h-full object-contain"
            />
          </a>
        </div>

        {/* Right Side Action Buttons */}
        <div className="justify-self-end flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Header Search Button */}
          <button
            onClick={onOpenSearch}
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFF3CC]/80 hover:bg-[#B80507] hover:text-[#FEBC01] text-[#B80507] flex items-center justify-center transition shadow-xs cursor-pointer"
            title="Search dishes"
          >
            <Search size={16} className="sm:hidden" />
            <Search size={18} className="hidden sm:block" />
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFF3CC]/80 hover:bg-[#B80507] hover:text-[#FEBC01] text-[#B80507] flex items-center justify-center transition shadow-xs cursor-pointer"
            title="View Cart"
          >
            <ShoppingBag size={16} className="sm:hidden" />
            <ShoppingBag size={18} className="hidden sm:block" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#B80507] text-[#FEBC01] ring-2 ring-[#FEBC01] text-[9px] sm:text-[10px] font-extrabold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#FFF3CC]/80 hover:bg-[#FEBC01] text-[#B80507] flex items-center justify-center transition cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="bg-white border-b border-[#FEBC01]/50 p-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="font-bold text-sm text-gray-900">Select Restaurant Branch</span>
            <span className="text-xs text-[#B80507] font-semibold">Karachi</span>
          </div>

          <div className="space-y-2">
            {branches.length > 0 ? (
              branches.map((b) => (
                <div
                  key={b.id}
                  onClick={onOpenLocation}
                  className="p-3 rounded-2xl bg-[#FFF8E1] border border-[#FEBC01]/60 flex items-center justify-between cursor-pointer hover:border-[#B80507] transition"
                >
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{b.name}</h4>
                    <p className="text-xs text-gray-600">{b.address}</p>
                  </div>
                </div>
              ))
            ) : (
              <div
                onClick={onOpenLocation}
                className="p-3 rounded-2xl bg-[#FFF8E1] border border-[#FEBC01]/60 flex items-center justify-between cursor-pointer hover:border-[#B80507] transition"
              >
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Original Hot N Tasty Roll</h4>
                  <p className="text-xs text-gray-600">Shop #9, Malir 15, Muhabbat Nagar, Karachi</p>
                </div>
              </div>
            )}
          </div>

          <a
            href="tel:+923128456850"
            className="w-full py-3 rounded-2xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold text-xs flex items-center justify-center gap-2 shadow transition"
          >
            <Phone size={16} /> Call Restaurant (0312-8456850)
          </a>
        </div>
      )}
    </header>
  )
}
