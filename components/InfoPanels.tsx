'use client'

import { MapPin, UtensilsCrossed } from 'lucide-react'

export default function InfoPanels() {
  return (
    <section className="max-w-7xl mx-auto px-5 pb-16 pt-6 grid md:grid-cols-2 gap-6 font-sans">
      <div className="bg-gradient-to-br from-white to-[#FAF6F0] rounded-3xl p-8 shadow-sm border border-[#c4a16c]/20 relative overflow-hidden group hover:shadow-md transition">
        <div className="absolute right-4 bottom-4 text-[#c4a16c]/10 group-hover:scale-110 transition-transform">
          <UtensilsCrossed size={120} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#c4a16c]/15 text-[#c4a16c] flex items-center justify-center">
            <UtensilsCrossed size={24} />
          </div>
          <h2 className="font-serif italic font-normal text-3xl lg:text-4xl text-gray-900">
            Order Online from Zaffron
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            Fresh, piping hot Desi Karahis, Kebabs & Biryani delivered directlyyy to your doorstep in Karachi with real-time order tracking.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gray-900 hover:bg-black text-white px-7 py-3.5 text-sm font-bold shadow transition"
          >
            Start Ordering
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-sm border border-gray-200 relative overflow-hidden group hover:shadow-md transition">
        <div className="absolute right-4 bottom-4 text-gray-200 group-hover:scale-110 transition-transform">
          <MapPin size={120} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-gray-100 text-gray-800 flex items-center justify-center">
            <MapPin size={24} />
          </div>
          <h2 className="font-serif italic font-normal text-3xl lg:text-4xl text-gray-900">
            Visit Our Restaurant
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            Experience traditional Pakistani hospitality in an authentic atmosphere. Serving DHA Phase 1, Clifton & Gulshan.
          </p>
          <button
            onClick={() => alert('Opening Google Maps Directions to Zaffron Restaurant...')}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-gray-300 hover:border-gray-900 px-7 py-3 text-sm font-bold text-gray-800 transition"
          >
            Get Directions
          </button>
        </div>
      </div>
    </section>
  )
}
