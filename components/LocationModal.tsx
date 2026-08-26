'use client'

import { useState } from 'react'
import { X, MapPin, ChevronDown, Crosshair, Check, Truck, ShoppingBag } from 'lucide-react'
import { locationsList } from '@/data/menuData'

interface LocationModalProps {
  isOpen: boolean
  orderType: 'delivery' | 'pickup'
  selectedLocation: string
  onSave: (orderType: 'delivery' | 'pickup', location: string) => void
  onClose: () => void
}

export default function LocationModal({
  isOpen,
  orderType: initialOrderType,
  selectedLocation: initialLocation,
  onSave,
  onClose
}: LocationModalProps) {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>(initialOrderType)
  const [location, setLocation] = useState(initialLocation)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  if (!isOpen) return null

  const handleSelect = () => {
    onSave(orderType, location)
    onClose()
  }

  const handleUseCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocation('DHA Phase 1, Karachi')
        },
        () => {
          setLocation('DHA Phase 1, Karachi')
        }
      )
    } else {
      setLocation('DHA Phase 1, Karachi')
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-[390px] bg-white rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 border border-gray-100 font-sans">
        
        {/* Zaffron Gold Theme Header Bar */}
        <div className="bg-gradient-to-r from-[#b89d75] via-[#a68b65] to-[#b89d75] px-5 py-4 flex items-center justify-between text-white shadow-xs">
          <div className="flex items-center gap-2">
            <span className="font-serif italic text-xl font-bold text-white tracking-tight drop-shadow-xs">
              Zaffron
            </span>
            <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase border-l border-white/30 pl-2">
              Karachi
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer"
            title="Close"
          >
            <X size={15} />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-5 space-y-4 text-center">
          <div>
            <h3 className="font-serif italic text-lg font-bold text-gray-900 tracking-tight">
              Select Your Order Type
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Choose how you want to receive your meal</p>
          </div>

          {/* Delivery / Pick-Up Switcher */}
          <div className="bg-[#FAF6F0] p-1 rounded-xl flex gap-1 w-full border border-[#b89d75]/30">
            <button
              onClick={() => setOrderType('delivery')}
              className={`flex-1 py-2.5 px-3 rounded-lg font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                orderType === 'delivery'
                  ? 'bg-[#b89d75] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Truck size={14} />
              <span>Delivery</span>
            </button>
            <button
              onClick={() => setOrderType('pickup')}
              className={`flex-1 py-2.5 px-3 rounded-lg font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                orderType === 'pickup'
                  ? 'bg-[#b89d75] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ShoppingBag size={14} />
              <span>Pick-Up</span>
            </button>
          </div>

          {/* Location Actions & Selection */}
          <div className="space-y-2 text-left">
            <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              Select Location
            </label>

            {/* Geolocation Button */}
            <button
              onClick={handleUseCurrentLocation}
              className="w-full inline-flex items-center justify-center gap-2 border border-[#b89d75]/40 bg-[#FAF6F0] text-[#b89d75] hover:bg-[#b89d75] hover:text-white rounded-xl py-2.5 px-4 font-bold text-xs transition-all cursor-pointer group"
            >
              <Crosshair size={14} className="group-hover:rotate-45 transition-transform" />
              <span>Use Current Location</span>
            </button>

            {/* Location Dropdown - OPENS UPWARDS (bottom-full mb-2) to avoid modal scrollbar */}
            <div className="relative pt-1">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full border border-gray-200 rounded-xl bg-white p-3 flex items-center justify-between text-left hover:border-[#b89d75] transition-all shadow-xs cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-[#b89d75]" />
                  <span className="font-bold text-gray-900 text-xs sm:text-sm">{location}</span>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Options Popup UPWARDS */}
              {isDropdownOpen && (
                <div className="absolute left-0 right-0 bottom-full mb-2 bg-white rounded-xl border border-gray-200 shadow-2xl z-50 max-h-48 overflow-y-auto divide-y divide-gray-100 animate-in fade-in zoom-in-95 duration-150">
                  {locationsList.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setLocation(loc)
                        setIsDropdownOpen(false)
                      }}
                      className="w-full p-3 text-left font-semibold text-xs text-gray-800 hover:bg-[#FAF6F0] hover:text-[#b89d75] transition flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className={location === loc ? 'text-[#b89d75]' : 'text-gray-400'} />
                        <span>{loc}</span>
                      </div>
                      {location === loc && <Check size={14} className="text-[#b89d75]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Confirm Button */}
          <div className="pt-1">
            <button
              onClick={handleSelect}
              className="w-full bg-[#b89d75] hover:bg-[#a68b65] text-white py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide uppercase shadow-md transition-all active:scale-[0.98] cursor-pointer"
            >
              Confirm Location
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
