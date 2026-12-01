'use client'

import { MapPin, UtensilsCrossed } from 'lucide-react'

export default function InfoPanels() {
  return (
    <section className="max-w-7xl mx-auto px-5 pb-16 pt-6 grid md:grid-cols-2 gap-6 font-sans">
      <div className="bg-gradient-to-br from-white to-[#FFF8E1] rounded-3xl p-8 shadow-sm border border-[#FEBC01]/50 relative overflow-hidden group hover:shadow-md transition">
        <div className="absolute right-4 bottom-4 text-[#FEBC01]/25 group-hover:scale-110 transition-transform">
          <UtensilsCrossed size={120} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#B80507]/10 text-[#B80507] flex items-center justify-center">
            <UtensilsCrossed size={24} />
          </div>
          <h2 className="font-serif italic font-normal text-3xl lg:text-4xl text-gray-900">
            Order Online from Hot N Tasty Roll
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            Fresh, piping hot Rolls, Zinger Burgers, Broast, Pizza, BBQ &amp; Karahi delivered straight to your doorstep across Malir 15 &amp; nearby Karachi areas.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] px-7 py-3.5 text-sm font-bold shadow transition cursor-pointer"
          >
            Start Ordering
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-[#FFF5F5] rounded-3xl p-8 shadow-sm border border-[#B80507]/20 relative overflow-hidden group hover:shadow-md transition">
        <div className="absolute right-4 bottom-4 text-[#B80507]/10 group-hover:scale-110 transition-transform">
          <MapPin size={120} />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF3CC] text-[#B80507] flex items-center justify-center">
            <MapPin size={24} />
          </div>
          <h2 className="font-serif italic font-normal text-3xl lg:text-4xl text-gray-900">
            Visit Our Restaurant
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            Shop #9, Malir 15, Muhabbat Nagar, Karachi (Our only official branch — کوئی دوسری برانچ نہیں ہے). Call 0312-8456850 for takeaway &amp; delivery.
          </p>
          <button
            onClick={() =>
              window.open(
                'https://www.google.com/maps/search/?api=1&query=Malir+15+Muhabbat+Nagar+Karachi',
                '_blank',
                'noopener,noreferrer'
              )
            }
            className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-[#B80507] hover:bg-[#B80507] hover:text-[#FEBC01] px-7 py-3 text-sm font-bold text-[#B80507] transition cursor-pointer"
          >
            Get Directions
          </button>
        </div>
      </div>
    </section>
  )
}
