'use client'

import { useState } from 'react'
import { X, MapPin, ChevronDown, Crosshair, Check } from 'lucide-react'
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
          setLocation('Akhtar Colony')
        },
        () => {
          setLocation('Akhtar Colony')
        }
      )
    } else {
      setLocation('Akhtar Colony')
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-[420px] bg-white rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-30 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full transition"
        >
          <X size={18} />
        </button>

        {/* Top Gold Header Banner */}
        <div className="h-36 bg-[#b89d75] relative flex items-center justify-center rounded-t-[32px]">
          {/* Logo Badge Overlay */}
          <div className="w-24 h-24 bg-white rounded-2xl p-2.5 shadow-xl flex items-center justify-center absolute -bottom-10 z-20 border-2 border-white/80">
            <img
              src="https://assets.indolj.io/upload/1749891712-Pathan.jpg"
              alt="Pathan Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Modal Body */}
        <div className="pt-14 px-6 pb-6 text-center space-y-4">
          <h3 className="font-extrabold text-xl text-gray-800 tracking-tight">
            Select Your Order Type
          </h3>

          {/* Delivery / Pick-Up Toggle Switcher */}
          <div className="bg-[#f0ece5] p-1 rounded-full inline-flex gap-1 w-full max-w-[280px] shadow-inner">
            <button
              onClick={() => setOrderType('delivery')}
              className={`flex-1 py-2.5 px-4 rounded-full font-bold text-sm transition-all duration-200 ${
                orderType === 'delivery'
                  ? 'bg-[#b89d75] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Delivery
            </button>
            <button
              onClick={() => setOrderType('pickup')}
              className={`flex-1 py-2.5 px-4 rounded-full font-bold text-sm transition-all duration-200 ${
                orderType === 'pickup'
                  ? 'bg-[#b89d75] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pick-Up
            </button>
          </div>

          <div className="space-y-3 pt-1">
            <p className="text-xs font-semibold text-gray-500">Please select your location</p>

            {/* Use Current Location Button */}
            <button
              onClick={handleUseCurrentLocation}
              className="w-full inline-flex items-center justify-center gap-2 border border-[#b89d75]/50 bg-[#FAF6F0] text-[#b89d75] hover:bg-[#b89d75]/10 rounded-full py-3 px-5 font-bold text-sm transition shadow-xs"
            >
              <Crosshair size={18} />
              <span>Use Current Location</span>
            </button>
          </div>

          {/* Location Dropdown Select */}
          <div className="text-left space-y-2 pt-2">
            <label className="block text-xs font-extrabold text-gray-700">
              Please select your location
            </label>

            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full border border-gray-200 rounded-2xl bg-white p-4 flex items-center justify-between text-left hover:border-gray-300 transition shadow-xs"
              >
                <span className="font-bold text-gray-900 text-base">{location}</span>
                <ChevronDown
                  size={20}
                  className={`text-gray-500 transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Options */}
              {isDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-gray-200 shadow-xl z-40 max-h-48 overflow-y-auto divide-y divide-gray-100">
                  {locationsList.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setLocation(loc)
                        setIsDropdownOpen(false)
                      }}
                      className="w-full p-3.5 text-left font-semibold text-sm text-gray-800 hover:bg-[#FAF6F0] hover:text-[#b89d75] transition flex items-center justify-between"
                    >
                      <span>{loc}</span>
                      {location === loc && <Check size={16} className="text-[#b89d75]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Select Button */}
          <div className="pt-3">
            <button
              onClick={handleSelect}
              className="w-full bg-[#b89d75] hover:bg-[#a68b65] text-white py-4 rounded-2xl font-extrabold text-base shadow-lg transition active:scale-[0.99]"
            >
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
