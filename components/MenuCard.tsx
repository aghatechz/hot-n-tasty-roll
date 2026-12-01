'use client'

import { motion } from 'framer-motion'
import { Plus, Flame, Sparkles } from 'lucide-react'
import { Item } from '@/types'

interface MenuCardProps {
  item: Item
  index: number
  onSelectItem: (item: Item) => void
  onQuickAdd: (item: Item) => void
}

export default function MenuCard({ item, index, onSelectItem, onQuickAdd }: MenuCardProps) {
  const isRollItem = item.category.toLowerCase().includes('roll')
  const opensModalOnAdd = Boolean(isRollItem || (item.variants && item.variants.length > 0))

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: Math.min(index * 0.02, 0.25) }}
      onClick={() => onSelectItem(item)}
      className="group relative bg-white rounded-[24px] border border-[#FEBC01]/35 hover:border-[#B80507]/50 shadow-xs hover:shadow-md p-4 sm:p-5 flex justify-between items-center min-h-[175px] sm:min-h-[190px] transition-all duration-300 cursor-pointer"
    >
      {/* Left Info Column */}
      <div className="pr-3 flex flex-col justify-between flex-1 h-full min-w-0">
        <div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="font-serif italic font-bold text-lg sm:text-xl text-gray-900 group-hover:text-[#B80507] transition-colors leading-snug">
              {item.name}
            </h3>
          </div>

          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            {item.isPopular && (
              <span className="bg-[#FFF3CC] text-[#9A5B00] border border-[#FEBC01]/50 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                <Sparkles size={10} /> Popular
              </span>
            )}
            {item.isSpicy && (
              <span className="bg-red-50 text-[#B80507] border border-red-200 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                <Flame size={10} /> Spicy
              </span>
            )}
            {item.variants && item.variants.length > 0 && (
              <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {item.variants.map((v) => v.label).join(' / ')}
              </span>
            )}
          </div>

          {item.description && (
            <p className="text-gray-500 text-xs line-clamp-2 mt-2 leading-relaxed font-normal">
              {item.description}
            </p>
          )}
        </div>

        {/* Price at Bottom */}
        <div className="mt-auto pt-3">
          <span className="text-[#B80507] font-extrabold text-sm sm:text-base">
            {item.priceFormatted}
          </span>
        </div>
      </div>

      {/* Right Image Container */}
      <div className="w-[44%] min-w-[130px] max-w-[160px] h-32 sm:h-36 rounded-2xl bg-[#FFF8E1] relative overflow-hidden shrink-0 shadow-inner">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 rounded-2xl"
        />
        {/* Floating Plus Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            if (opensModalOnAdd) {
              onSelectItem(item)
            } else {
              onQuickAdd(item)
            }
          }}
          className="absolute right-2 bottom-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold flex items-center justify-center shadow-md ring-2 ring-[#FEBC01]/80 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
          title={opensModalOnAdd ? 'Customize & Add' : 'Add to order'}
        >
          <Plus size={18} />
        </button>
      </div>
    </motion.article>
  )
}
