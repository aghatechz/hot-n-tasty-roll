'use client'

import { Star, Quote, CheckCircle2 } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Hamza Khan',
    location: 'Malir 15, Karachi',
    rating: 5,
    date: '2 days ago',
    comment: 'Shapatar Special Jumbo Roll aur Chicken Malai Mayo Cheese Roll bilkul lajawab hain! Malir 15 mein sabse best taste.',
    verified: true
  },
  {
    id: 2,
    name: 'Dr. Ayesha Malik',
    location: 'Model Colony, Malir',
    rating: 5,
    date: '1 week ago',
    comment: 'Ordered Family Deal 01 BBQ and Chicken Karahi for a family dinner. Fast delivery and piping hot food!',
    verified: true
  },
  {
    id: 3,
    name: 'Tariq Mahmood',
    location: 'Malir Halt, Karachi',
    rating: 5,
    date: '3 weeks ago',
    comment: 'King Size Zinger Burger, Crispy Broast aur Deal 01 price aur quality dono mein unbeatable hain.',
    verified: true
  }
]

export default function CustomerReviews() {
  return (
    <section className="py-16 bg-[#FFF0B3] border-t-2 border-b-2 border-[#FEBC01]/60 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.25em] uppercase text-[#B80507] mb-1 block">
            REAL GUEST EXPERIENCES
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-gray-900 font-normal">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-[#FEBC01]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="fill-[#FEBC01] stroke-[#E5A800]" />
            ))}
            <span className="text-xs font-bold text-[#B80507] ml-2">4.9 / 5.0 (500+ Reviews)</span>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-7 shadow-xs border border-[#FEBC01]/50 flex flex-col justify-between hover:shadow-md hover:border-[#B80507]/40 transition-all duration-300 relative group"
            >
              <Quote className="absolute right-6 top-6 text-[#B80507]/15 group-hover:text-[#FEBC01]/50 transition-colors" size={40} />

              <div className="space-y-3 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#FEBC01]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} className="fill-[#FEBC01] stroke-[#E5A800]" />
                  ))}
                </div>

                <p className="text-gray-700 text-sm leading-relaxed italic">
                  &quot;{rev.comment}&quot;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 mt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                    {rev.name}
                    {rev.verified && (
                      <span title="Verified Customer" className="inline-flex">
                        <CheckCircle2 size={14} className="text-emerald-500 fill-emerald-50 shrink-0" />
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-gray-400">{rev.location}</p>
                </div>
                <span className="text-[11px] font-semibold text-gray-400">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
