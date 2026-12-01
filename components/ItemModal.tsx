'use client'

import { useState, useEffect } from 'react'
import {
  X,
  Plus,
  Minus,
  Trash2,
  Share2,
  Check,
  AlertCircle,
  ArrowRight,
  Flame,
  Sparkles
} from 'lucide-react'
import { Item, ItemVariant } from '@/types'

interface ItemModalProps {
  item: Item | null
  onClose: () => void
  onAddToCart: (
    item: Item,
    quantity: number,
    instructions: string,
    selectedVariant?: ItemVariant
  ) => void
}

const ROLL_PREFERENCES = ['Paratha', 'Chapati'] as const

export default function ItemModal({ item, onClose, onAddToCart }: ItemModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [instructions, setInstructions] = useState('')
  const [selectedVariant, setSelectedVariant] = useState<ItemVariant | undefined>(undefined)
  const [breadPreference, setBreadPreference] = useState<string>('')
  const [prefError, setPrefError] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)

  useEffect(() => {
    if (item) {
      setQuantity(1)
      setInstructions('')
      setSelectedVariant(item.variants?.[0])
      setBreadPreference('')
      setPrefError(false)
      setCopiedShare(false)
    }
  }, [item])

  if (!item) return null

  const isRollItem = item.category.toLowerCase().includes('roll')
  const hasVariants = Boolean(item.variants && item.variants.length > 0)
  const activePrice = selectedVariant ? selectedVariant.price : item.price
  const displayTotal = activePrice * quantity

  const handleShare = async () => {
    const shareText = `${item.name} (${item.priceFormatted}) - Original Hot N Tasty Roll, Malir 15 Karachi`
    try {
      if (navigator.share) {
        await navigator.share({ title: item.name, text: shareText, url: window.location.href })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} - ${window.location.href}`)
        setCopiedShare(true)
        setTimeout(() => setCopiedShare(false), 1800)
      }
    } catch {
      // User cancelled share dialog
    }
  }

  const handleAdd = () => {
    if (isRollItem && !breadPreference) {
      setPrefError(true)
      return
    }

    const trimmedNote = instructions.trim()
    const combinedInstructions = isRollItem
      ? trimmedNote
        ? `${breadPreference} • ${trimmedNote}`
        : breadPreference
      : trimmedNote

    onAddToCart(item, quantity, combinedInstructions, selectedVariant)
    setQuantity(1)
    setInstructions('')
    setBreadPreference('')
    setPrefError(false)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-[28px] overflow-hidden shadow-2xl border-2 border-[#FEBC01]/60 flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200 font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Image Column */}
        <div className="relative md:w-[46%] h-60 sm:h-72 md:h-auto md:min-h-[470px] bg-[#1A0505] shrink-0 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />

          {/* Top Left Badges */}
          <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
            {item.isPopular && (
              <span className="bg-[#FEBC01] text-[#7A0305] text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                <Sparkles size={12} /> Popular
              </span>
            )}
            {item.isSpicy && (
              <span className="bg-[#B80507] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                <Flame size={12} /> Spicy
              </span>
            )}
          </div>

          {/* Mobile Top Right Share & Close */}
          <div className="md:hidden absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="w-9 h-9 rounded-full bg-[#B80507] text-white flex items-center justify-center shadow-lg cursor-pointer"
              title="Share"
            >
              {copiedShare ? <Check size={16} /> : <Share2 size={16} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#B80507] text-white flex items-center justify-center shadow-lg cursor-pointer"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>

          {/* Bottom Title Overlay */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FEBC01] block mb-1">
              {item.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight drop-shadow">
              {item.name}
            </h2>
            {item.description && (
              <p className="text-xs text-white/80 mt-1.5 line-clamp-2">{item.description}</p>
            )}
          </div>
        </div>

        {/* Right Options & Cart Column */}
        <div className="md:w-[54%] flex flex-col justify-between bg-white max-h-[70vh] md:max-h-[86vh]">
          {/* Top Price & Action Icons (Desktop) */}
          <div className="px-5 sm:px-6 pt-5 pb-3 flex items-center justify-between border-b border-[#FEBC01]/35">
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#2A0405]">
                {activePrice > 0 ? `Rs. ${activePrice.toLocaleString()}` : item.priceFormatted}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="w-9 h-9 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] flex items-center justify-center shadow transition cursor-pointer"
                title={copiedShare ? 'Copied!' : 'Share Item'}
              >
                {copiedShare ? <Check size={16} /> : <Share2 size={16} />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#B80507] hover:bg-[#960405] text-white flex items-center justify-center shadow transition cursor-pointer"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-5">
            {/* CHOOSE AN OPTION */}
            <div>
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-800 mb-2.5">
                Choose an Option
              </span>

              {hasVariants && item.variants ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {item.variants.map((variant) => {
                    const isSelected = selectedVariant?.label === variant.label
                    return (
                      <button
                        key={variant.label}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`p-3 rounded-2xl border-2 text-left flex items-center gap-2.5 transition cursor-pointer ${
                          isSelected
                            ? 'border-[#B80507] bg-[#FFF8E1]'
                            : 'border-gray-200 bg-white hover:border-[#FEBC01]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#B80507]' : 'border-gray-300'
                          }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-[#B80507]" />}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-gray-900">
                            {variant.label}
                          </span>
                          <span className="block text-xs font-extrabold text-[#B80507]">
                            Rs. {variant.price.toLocaleString()}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 border-[#B80507] bg-[#FFF8E1]">
                  <span className="w-4 h-4 rounded-full border-2 border-[#B80507] flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#B80507]" />
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-gray-900">Regular</span>
                    <span className="block text-xs font-extrabold text-[#B80507]">
                      {activePrice > 0 ? `Rs. ${activePrice.toLocaleString()}` : item.priceFormatted}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Select Your Preference (Required for Rolls: Paratha / Chapati) */}
            {isRollItem && (
              <div
                className={`rounded-2xl border-2 p-4 space-y-2.5 transition ${
                  prefError
                    ? 'border-[#B80507] bg-[#FFF5F5]'
                    : 'border-[#FEBC01]/60 bg-[#FFFDF8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#2A0405]">
                    Select Your Preference
                  </span>
                  {breadPreference ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FEBC01] text-[#7A0305]">
                      <Check size={11} /> Selected
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF5F5] text-[#B80507] border border-[#B80507]/30">
                      <AlertCircle size={11} /> Required
                    </span>
                  )}
                </div>

                {prefError && (
                  <p className="text-xs font-bold text-[#B80507]">
                    Please select Paratha or Chapati to continue.
                  </p>
                )}

                <div className="space-y-2">
                  {ROLL_PREFERENCES.map((pref) => {
                    const isSelected = breadPreference === pref
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => {
                          setBreadPreference(pref)
                          setPrefError(false)
                        }}
                        className={`w-full px-4 py-3 rounded-xl border-2 flex items-center gap-3 text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-[#B80507] bg-white shadow-xs'
                            : 'border-gray-200 bg-white hover:border-[#FEBC01]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#B80507]' : 'border-gray-300'
                          }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-[#B80507]" />}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">{pref}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div>
              <label className="block text-xs font-extrabold text-gray-800 mb-2">
                Special Instructions
              </label>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Please enter instructions about this item"
                className="w-full border border-[#FEBC01]/70 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507] bg-[#FFFDF8]"
                rows={2}
              />
            </div>
          </div>

          {/* Sticky Bottom Quantity & Add to Cart Bar */}
          <div className="px-5 sm:px-6 py-4 border-t border-[#FEBC01]/40 bg-white flex items-center justify-between gap-3">
            {/* Quantity Pill */}
            <div className="flex items-center gap-2.5 bg-[#FFF5F5] border border-[#B80507]/25 rounded-full p-1">
              <button
                type="button"
                onClick={() => {
                  if (quantity === 1) {
                    onClose()
                  } else {
                    setQuantity(quantity - 1)
                  }
                }}
                className="w-8 h-8 rounded-full bg-white text-[#B80507] hover:bg-[#FFF3CC] flex items-center justify-center shadow-xs transition cursor-pointer"
                title={quantity === 1 ? 'Cancel' : 'Decrease quantity'}
              >
                {quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
              </button>

              <span className="font-extrabold text-sm text-[#2A0405] w-5 text-center">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] flex items-center justify-center shadow-xs transition cursor-pointer"
                title="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            {/* Add to Cart CTA */}
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 bg-[#B80507] hover:bg-[#960405] text-white py-3 px-5 rounded-full font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span className="text-[#FEBC01]">
                {activePrice > 0 ? `Rs. ${displayTotal.toLocaleString()}` : 'Call'}
              </span>
              <span className="text-white/40">|</span>
              <span className="flex items-center gap-1.5">
                Add to Cart <ArrowRight size={16} className="text-[#FEBC01]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
