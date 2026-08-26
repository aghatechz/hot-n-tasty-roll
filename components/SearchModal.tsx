'use client'

import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { items } from '@/data/menuData'
import { Item } from '@/types'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectItem: (item: Item) => void
}

export default function SearchModal({ isOpen, onClose, onSelectItem }: SearchModalProps) {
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-3 bg-gray-100 px-4 py-3 rounded-2xl border border-gray-200">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Karahi, Biryani, Kebabs, Naan..."
            className="w-full bg-transparent text-sm text-gray-900 focus:outline-none placeholder-gray-400"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
          <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200">
            <X size={20} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto space-y-3 pt-2">
          {query.trim() === '' ? (
            <p className="text-center text-xs text-gray-400 py-6">
              Type to search any Desi dish from Pathan menu...
            </p>
          ) : filteredItems.length === 0 ? (
            <p className="text-center text-sm text-gray-500 py-8">
              No dishes found matching &quot;{query}&quot;
            </p>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectItem(item)
                  onClose()
                }}
                className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#FAF6F0] cursor-pointer border border-transparent hover:border-gray-200 transition"
              >
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-gray-900 truncate">{item.name}</h4>
                  <p className="text-xs text-gray-500 truncate">{item.category}</p>
                </div>
                <span className="font-bold text-[#c4a16c] text-sm">{item.priceFormatted}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
