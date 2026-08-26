'use client'

import { useState } from 'react'
import { X, Plus, Minus, Flame, Sparkles } from 'lucide-react'
import { Item } from '@/types'

interface ItemModalProps {
  item: Item | null
  onClose: () => void
  onAddToCart: (item: Item, quantity: number, instructions: string) => void
}

export default function ItemModal({ item, onClose, onAddToCart }: ItemModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [instructions, setInstructions] = useState('')

  if (!item) return null

  const handleAdd = () => {
    onAddToCart(item, quantity, instructions)
    setQuantity(1)
    setInstructions('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full text-gray-700 shadow-md backdrop-blur-sm transition"
        >
          <X size={20} />
        </button>

        {/* Item Image Banner */}
        <div className="relative h-64 w-full bg-gray-100">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 flex gap-2">
            {item.isPopular && (
              <span className="bg-[#b89d75] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                <Sparkles size={12} /> Popular
              </span>
            )}
            {item.isSpicy && (
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                <Flame size={12} /> Spicy
              </span>
            )}
          </div>
        </div>

        {/* Details Content */}
        <div className="p-6 space-y-4 font-sans">
          <div>
            <div className="flex justify-between items-start">
              <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                {item.name}
              </h2>
              <span className="text-xl font-bold text-[#b89d75] shrink-0 ml-2">{item.priceFormatted}</span>
            </div>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">{item.description}</p>
          </div>

          {/* Special Instructions */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              Special Instructions / Cooking Preference
            </label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Less spicy, extra salad, no onions..."
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b89d75] bg-gray-50"
              rows={2}
            />
          </div>

          {/* Quantity & Action CTA */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1.5 border border-gray-200">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 transition"
              >
                <Minus size={16} />
              </button>
              <span className="font-bold text-gray-900 w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 transition"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 bg-[#b89d75] hover:bg-[#a68b65] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-between"
            >
              <span>Add to Order</span>
              <span>Rs. {item.price * quantity}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
