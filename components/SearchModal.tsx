'use client'

import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { items as defaultItems } from '@/data/menuData'
import { Item } from '@/types'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  items?: Item[]
  onSelectItem: (item: Item) => void
}

export default function SearchModal({ isOpen, onClose, items = defaultItems, onSelectItem }: SearchModalProps) {
  const [query, setQuery] = useState('')

  if (!isOpen) return null

  const filteredItems = query.trim()
    ? items.filter(
        (i) =>
          i.name.toLowerCase().includes(query.toLowerCase()) ||
          i.category.toLowerCase().includes(query.toLowerCase()) ||
          i.description.toLowerCase().includes(query.toLowerCase())
      )
    : []

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 font-sans">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
        {/* Search Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center gap-3">
          <Search size={22} className="text-[#b89d75] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Zaffron dishes, karahis, biryani..."
            className="w-full text-base sm:text-lg font-medium text-gray-900 focus:outline-none placeholder-gray-400 bg-transparent"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Results / Suggestions */}
        <div className="p-4 max-h-[420px] overflow-y-auto space-y-2">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-gray-400 text-sm">
              Type dish name like &quot;Mutton Ribs&quot;, &quot;Karahi&quot; or &quot;Pulao&quot;
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-8 text-center text-gray-500 text-sm font-medium">
              No dishes found matching &quot;{query}&quot;
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#FAF6F0] cursor-pointer border border-transparent hover:border-[#b89d75]/30 transition group"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif italic font-bold text-base text-gray-900 group-hover:text-[#b89d75] transition truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500 truncate font-sans">{item.category}</p>
                </div>
                <span className="font-bold text-[#b89d75] text-sm pr-2 font-sans">
                  {item.priceFormatted}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
