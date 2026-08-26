'use client'

import { Star, Quote, CheckCircle2 } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Hamza Khan',
    location: 'DHA Phase 6, Karachi',
    rating: 5,
    date: '2 days ago',
    comment: 'The Zaffron Mutton Ribs are hands down the best charcoal grilled ribs in Karachi! Melt-in-mouth tender and super flavorful.',
    verified: true
  },
  {
    id: 2,
    name: 'Dr. Ayesha Malik',
    location: 'Clifton Block 4, Karachi',
    rating: 5,
    date: '1 week ago',
    comment: 'Ordered Chicken Shinwari Karahi for a family dinner. The delivery was fast, food arrived boiling hot and authentic taste!',
    verified: true
  },
  {
    id: 3,
    name: 'Tariq Mahmood',
    location: 'PECHS, Karachi',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Authentic flavors. The Peshawari Kabuli Pulao with sweet carrots and Roghani Naan is unbeatable.',
    verified: true
  }
]

export default function CustomerReviews() {
  return (
    <section className="py-16 bg-[#FAF6F0] border-t border-b border-[#c4a16c]/20 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#b89d75] mb-1 block">
            REAL GUEST EXPERIENCES
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-gray-900 font-normal">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="fill-amber-400 stroke-amber-400" />
            ))}
            <span className="text-xs font-bold text-gray-700 ml-2">4.9 / 5.0 (500+ Reviews)</span>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-7 shadow-xs border border-gray-200/80 flex flex-col justify-between hover:shadow-md transition-all duration-300 relative group"
            >
              <Quote className="absolute right-6 top-6 text-[#b89d75]/15 group-hover:text-[#b89d75]/30 transition-colors" size={40} />

              <div className="space-y-3 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} className="fill-amber-400 stroke-amber-400" />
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
