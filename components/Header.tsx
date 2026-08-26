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
  const displayLocation = selectedLocation || location || 'Akhtar Colony'

  return (
    <header className="relative z-40 bg-[#fffdfb] border-b border-gray-200/60 shadow-xs font-sans">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between relative">
        
        {/* Left Side: Delivery / Pick-Up Location Pill Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenLocation}
            className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-gray-300 bg-white hover:border-[#b89d75] hover:bg-[#FAF6F0] transition-all shadow-xs group cursor-pointer"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#FAF6F0] group-hover:bg-[#b89d75] group-hover:text-white text-[#b89d75] flex items-center justify-center transition-colors shrink-0">
              <MapPin size={14} />
            </div>

            <div className="text-left leading-tight">
              <span className="hidden sm:block text-[9px] font-extrabold uppercase tracking-widest text-gray-400">
                {orderType === 'delivery' ? 'DELIVERY' : 'PICK-UP'}
              </span>
              <span className="block text-xs sm:text-sm font-bold text-gray-900 truncate max-w-[90px] min-[400px]:max-w-[120px] sm:max-w-[160px]">
                {displayLocation}
              </span>
            </div>

            <ChevronRight size={14} className="text-gray-400 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Optional Phone Order Button (Hidden on Mobile) */}
          <a
            href="tel:+923390728426"
            className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-full border border-gray-200 bg-white hover:border-[#b89d75] text-gray-700 text-xs font-bold transition shadow-xs"
          >
            <Phone size={14} className="text-[#b89d75]" />
            <span>+92 (339) 072-8426</span>
          </a>
        </div>

        {/* Center: Circular Brand Badge Hanging Over Banner */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1.5 sm:top-2 z-50">
          <div className="w-15 h-15 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-white border-2 border-[#b89d75] shadow-xl flex items-center justify-center p-1.5 hover:scale-105 transition-transform cursor-pointer">
            <img
              src="https://assets.indolj.io/upload/1749891712-Pathan.jpg"
              alt="Pathan Logo"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Right Side Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Header Search Button */}
          <button
            onClick={onOpenSearch}
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gray-100 hover:bg-[#FAF6F0] hover:text-[#b89d75] text-gray-700 flex items-center justify-center transition shadow-xs cursor-pointer"
            title="Search dishes"
          >
            <Search size={18} />
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gray-100 hover:bg-[#FAF6F0] hover:text-[#b89d75] text-gray-700 flex items-center justify-center transition shadow-xs cursor-pointer"
            title="View Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#b89d75] text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="bg-white border-b border-gray-200 p-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="font-bold text-sm text-gray-900">Select Restaurant Branch</span>
            <span className="text-xs text-[#b89d75] font-semibold">Karachi</span>
          </div>

          <div className="space-y-2">
            {branches.length > 0 ? (
              branches.map((b) => (
                <div
                  key={b.id}
                  onClick={onOpenLocation}
                  className="p-3 rounded-2xl bg-[#FAF6F0] border border-[#b89d75]/30 flex items-center justify-between cursor-pointer hover:border-[#b89d75] transition"
                >
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{b.name}</h4>
                    <p className="text-xs text-gray-500">{b.address}</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Open
                  </span>
                </div>
              ))
            ) : (
              <div
                onClick={onOpenLocation}
                className="p-3 rounded-2xl bg-[#FAF6F0] border border-[#b89d75]/30 flex items-center justify-between cursor-pointer hover:border-[#b89d75] transition"
              >
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Pathan Restaurant Akhtar Colony</h4>
                  <p className="text-xs text-gray-500">Akhtar Colony, DHA Phase 1, Karachi</p>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Open
                </span>
              </div>
            )}
          </div>

          <a
            href="tel:+923390728426"
            className="w-full py-3 rounded-2xl bg-gray-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow"
          >
            <Phone size={16} /> Call Restaurant (+92 339 072-8426)
          </a>
        </div>
      )}
    </header>
  )
}
