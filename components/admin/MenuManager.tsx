'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Search,
  Edit3,
  RotateCcw,
  Plus,
  Eye,
  EyeOff,
  Save,
  X,
  Flame,
  Sparkles,
  Truck,
  Check
} from 'lucide-react'
import { Item, ItemVariant } from '@/types'

const PRESET_IMAGES = [
  { label: 'Deal 01', path: '/menu/deal-01.png' },
  { label: 'Jumbo Roll', path: '/menu/jumbo-roll.jpg' },
  { label: 'Chicken Roll', path: '/menu/roll.jpg' },
  { label: 'Kabab Roll', path: '/menu/kabab-roll.jpg' },
  { label: 'Chicken Tikka', path: '/menu/chicken-tikka.jpg' },
  { label: 'BBQ Platter', path: '/menu/platter.jpg' },
  { label: 'Chicken Broast', path: '/menu/broast.jpg' },
  { label: 'Zinger Burger', path: '/menu/zinger.jpg' },
  { label: 'Beef Burger', path: '/menu/burger.jpg' },
  { label: 'Club Sandwich', path: '/menu/sandwich.jpg' },
  { label: 'Pizza', path: '/menu/pizza.jpg' },
  { label: 'Chicken Karahi', path: '/menu/chicken-karahi.jpg' },
  { label: 'White Handi', path: '/menu/white-karahi-handi.jpg' },
  { label: 'French Fries', path: '/menu/fries.jpg' },
  { label: 'Pasta', path: '/menu/pasta.jpg' },
  { label: 'Fried Rice', path: '/menu/chinese-rice.jpg' },
  { label: 'Chowmein', path: '/menu/chowmein.jpg' },
  { label: 'Soup', path: '/menu/soup.jpg' },
  { label: 'Drinks', path: '/menu/drink.jpg' },
  { label: 'Paratha', path: '/menu/paratha.jpg' }
]

interface MenuManagerProps {
  initialCategory?: string
}

const ITEMS_PER_PAGE = 24

export default function MenuManager({ initialCategory }: MenuManagerProps) {
  const [items, setItems] = useState<Item[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [deliveryFee, setDeliveryFee] = useState<number>(150)
  const [feeInput, setFeeInput] = useState<string>('150')
  const [feeSaved, setFeeSaved] = useState(false)
  const [overridesCount, setOverridesCount] = useState(0)

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [onlyCustomized, setOnlyCustomized] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory)
      setPage(1)
    }
  }, [initialCategory])

  const [editingItem, setEditingItem] = useState<Item | null>(null)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editPrice, setEditPrice] = useState('0')
  const [editVariants, setEditVariants] = useState<ItemVariant[]>([])
  const [editPopular, setEditPopular] = useState(false)
  const [editSpicy, setEditSpicy] = useState(false)
  const [editHidden, setEditHidden] = useState(false)
  const [savingEdit, setSavingEdit] = useState(false)

  const [showAddModal, setShowAddModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newCategory, setNewCategory] = useState('Discounted Deals')
  const [newDescription, setNewDescription] = useState('')
  const [newPrice, setNewPrice] = useState('500')
  const [newImage, setNewImage] = useState('/menu/deal-01.png')
  const [newPopular, setNewPopular] = useState(false)
  const [newSpicy, setNewSpicy] = useState(false)
  const [savingNew, setSavingNew] = useState(false)

  const loadMenu = useCallback(async () => {
    setLoading(true)
    setErrorMsg('')
    try {
      const res = await fetch('/api/admin/menu', { cache: 'no-store' })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not load menu items.')
        return
      }
      setItems(data.items || [])
      setCategories(data.categories || [])
      setDeliveryFee(data.deliveryFee ?? 150)
      setFeeInput(String(data.deliveryFee ?? 150))
      setOverridesCount(data.overridesCount ?? 0)
      if (data.categories?.length > 0 && !data.categories.includes(newCategory)) {
        setNewCategory(data.categories[0])
      }
    } catch {
      setErrorMsg('Failed to connect to server.')
    } finally {
      setLoading(false)
    }
  }, [newCategory])

  useEffect(() => {
    loadMenu()
  }, [loadMenu])

  const openEditor = (item: Item) => {
    setEditingItem(item)
    setEditName(item.name)
    setEditDescription(item.description)
    setEditPrice(String(item.price))
    setEditVariants(item.variants ? item.variants.map((v) => ({ ...v })) : [])
    setEditPopular(Boolean(item.isPopular))
    setEditSpicy(Boolean(item.isSpicy))
    setEditHidden(Boolean(item.hidden))
  }

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingItem) return
    setSavingEdit(true)
    setErrorMsg('')
    try {
      const payload: Record<string, unknown> = {
        name: editName,
        description: editDescription,
        isPopular: editPopular,
        isSpicy: editSpicy,
        hidden: editHidden
      }
      if (editVariants.length > 0) {
        payload.variants = editVariants
      } else {
        payload.price = Number(editPrice)
      }

      const res = await fetch(`/api/admin/menu/${editingItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not save changes.')
        return
      }
      setEditingItem(null)
      await loadMenu()
    } catch {
      setErrorMsg('Network error saving product.')
    } finally {
      setSavingEdit(false)
    }
  }

  const handleToggleHidden = async (item: Item) => {
    try {
      const res = await fetch(`/api/admin/menu/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hidden: !item.hidden })
      })
      if (res.ok) {
        await loadMenu()
      }
    } catch {
      setErrorMsg('Failed to update availability.')
    }
  }

  const handleResetItem = async (item: Item) => {
    const label = item.isCustom ? `Delete custom item "${item.name}"?` : `Reset "${item.name}" back to default?`
    if (!confirm(label)) return
    try {
      const res = await fetch(`/api/admin/menu/${item.id}`, { method: 'DELETE' })
      if (res.ok) {
        await loadMenu()
      }
    } catch {
      setErrorMsg('Failed to reset item.')
    }
  }

  const handleSaveDeliveryFee = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/admin/menu', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deliveryFee: Number(feeInput) })
      })
      if (res.ok) {
        const data = await res.json()
        setDeliveryFee(data.deliveryFee)
        setFeeSaved(true)
        setTimeout(() => setFeeSaved(false), 2000)
      }
    } catch {
      setErrorMsg('Failed to update delivery fee.')
    }
  }

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingNew(true)
    setErrorMsg('')
    try {
      const res = await fetch('/api/admin/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName,
          category: newCategory,
          description: newDescription,
          price: Number(newPrice),
          image: newImage,
          isPopular: newPopular,
          isSpicy: newSpicy
        })
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not add item.')
        return
      }
      setShowAddModal(false)
      setNewName('')
      setNewDescription('')
      setNewPrice('500')
      await loadMenu()
    } catch {
      setErrorMsg('Network error adding item.')
    } finally {
      setSavingNew(false)
    }
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return items.filter((it) => {
      if (selectedCategory !== 'ALL' && it.category !== selectedCategory) return false
      if (onlyCustomized && !it.isCustomized) return false
      if (q) {
        return (
          it.name.toLowerCase().includes(q) ||
          it.category.toLowerCase().includes(q) ||
          it.description.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [items, selectedCategory, onlyCustomized, searchQuery])

  useEffect(() => {
    setPage(1)
  }, [selectedCategory, onlyCustomized, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE))
  const paginatedItems = useMemo(
    () => filteredItems.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE),
    [filteredItems, page]
  )

  return (
    <div className="space-y-5">
      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-[#FFF5F5] border border-[#B80507]/40 text-xs font-bold text-[#B80507]">
          {errorMsg}
        </div>
      )}

      {/* Top Website Controls Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 border-2 border-[#FEBC01]/60 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B80507]">
              Website Catalog Control
            </span>
            <h2 className="font-serif italic text-2xl font-bold text-[#2A0405]">
              Manage Menu, Prices &amp; Descriptions
            </h2>
            <p className="text-xs text-gray-600 mt-0.5">
              Total {items.length} products &amp; deals ({overridesCount} edited/custom). Changes go live immediately on website &amp; checkout.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold text-xs flex items-center gap-2 shadow-sm transition cursor-pointer shrink-0 self-start sm:self-center"
          >
            <Plus size={16} />
            <span>Add New Product / Deal</span>
          </button>
        </div>

        {/* Delivery Fee Setting */}
        <form
          onSubmit={handleSaveDeliveryFee}
          className="bg-[#FFF8E1] rounded-3xl p-5 border-2 border-[#FEBC01] shadow-xs flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#8A0305] flex items-center gap-1.5">
              <Truck size={15} /> Delivery Fee (PKR)
            </span>
            <span className="text-xs font-bold text-[#B80507]">Current: Rs. {deliveryFee}</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              max={2000}
              value={feeInput}
              onChange={(e) => setFeeInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-[#B80507]/30 bg-white text-sm font-bold text-[#2A0405] focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold text-xs flex items-center gap-1 transition cursor-pointer"
            >
              {feeSaved ? <Check size={14} /> : <Save size={14} />}
              <span>{feeSaved ? 'Saved' : 'Update'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-3xl p-4 border border-[#FEBC01]/60 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative flex-1 min-w-[210px] max-w-sm">
            <Search size={15} className="absolute left-3.5 top-2.5 text-[#B80507]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search item name, description..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-xs focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-xs font-bold text-[#2A0405] focus:outline-none focus:ring-2 focus:ring-[#B80507]"
          >
            <option value="ALL">All Categories ({items.length})</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyCustomized((v) => !v)}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              onlyCustomized
                ? 'bg-[#B80507] text-[#FEBC01] border-[#B80507]'
                : 'bg-[#FFF8E1] text-[#8A0305] border-[#FEBC01]'
            }`}
          >
            Edited Only ({overridesCount})
          </button>
        </div>

        <span className="text-xs font-bold text-[#B80507]">
          Showing {filteredItems.length} item(s)
        </span>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="bg-white rounded-3xl p-12 text-center text-sm text-gray-500 border border-[#FEBC01]/40">
          Loading menu catalog...
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paginatedItems.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-3xl p-4 border-2 transition shadow-xs flex gap-3.5 items-start ${
                item.hidden
                  ? 'border-[#B80507]/30 opacity-65 bg-[#FFF5F5]'
                  : item.isCustomized
                    ? 'border-[#FEBC01]'
                    : 'border-[#FEBC01]/40 hover:border-[#B80507]/50'
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-[#FEBC01]/50 bg-[#FFF8E1]"
              />

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#2A0405] truncate">{item.name}</h3>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#B80507] bg-[#FFF3CC] px-2 py-0.5 rounded-full mt-0.5">
                      {item.category}
                    </span>
                  </div>
                  <span className="font-extrabold text-sm text-[#B80507] shrink-0">
                    {item.priceFormatted}
                  </span>
                </div>

                <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>

                <div className="flex items-center justify-between gap-2 pt-1.5 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {item.isPopular && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEBC01] text-[#7A0305] flex items-center gap-0.5">
                        <Sparkles size={10} /> Popular
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#B80507] text-white flex items-center gap-0.5">
                        <Flame size={10} /> Spicy
                      </span>
                    )}
                    {item.isCustomized && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3CC] text-[#8A0305] border border-[#FEBC01]">
                        Edited
                      </span>
                    )}
                    {item.hidden && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#B80507]/15 text-[#B80507]">
                        Hidden
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleToggleHidden(item)}
                      className="p-1.5 rounded-lg border border-[#FEBC01] bg-[#FFF8E1] hover:bg-[#FEBC01] text-[#8A0305] transition cursor-pointer"
                      title={item.hidden ? 'Show on website' : 'Hide from website'}
                    >
                      {item.hidden ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>

                    <button
                      onClick={() => openEditor(item)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                    >
                      <Edit3 size={13} /> Edit
                    </button>

                    {item.isCustomized && (
                      <button
                        onClick={() => handleResetItem(item)}
                        className="p-1.5 rounded-lg border border-[#B80507]/30 bg-white hover:bg-[#FFF5F5] text-[#B80507] transition cursor-pointer"
                        title={item.isCustom ? 'Delete item' : 'Reset to default'}
                      >
                        <RotateCcw size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-[#FEBC01]/50 text-xs">
              <span className="font-semibold text-gray-600">
                Page {page} of {totalPages} ({filteredItems.length} items)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF8E1] text-[#8A0305] font-bold border border-[#FEBC01] disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-xl bg-[#B80507] text-[#FEBC01] font-bold disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Edit Item Modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingItem(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#FEBC01]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#960405] via-[#B80507] to-[#960405] px-6 py-4 flex items-center justify-between border-b-2 border-[#FEBC01]">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FEBC01] block">
                  Edit Website Product
                </span>
                <h3 className="font-serif italic text-xl font-bold text-white">
                  {editingItem.name}
                </h3>
              </div>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-full bg-white/15 hover:bg-[#FEBC01] hover:text-[#8A0305] text-white transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Product / Deal Name
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                />
              </div>

              {editVariants.length > 0 ? (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Size / Portion Prices (Rs.)
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {editVariants.map((v, idx) => (
                      <div
                        key={v.label}
                        className="p-2.5 rounded-xl bg-[#FFF8E1] border border-[#FEBC01]"
                      >
                        <span className="block text-[11px] font-bold text-[#8A0305] mb-1">
                          {v.label}
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={100000}
                          required
                          value={v.price}
                          onChange={(e) => {
                            const next = [...editVariants]
                            next[idx] = { ...next[idx], price: Number(e.target.value) }
                            setEditVariants(next)
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-[#B80507]/30 bg-white text-sm font-bold text-[#2A0405] focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Price (Rs.) — set 0 for &ldquo;Price on Call&rdquo;
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    required
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-sm font-bold text-[#B80507] focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                  />
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-800 bg-[#FFF8E1] px-3 py-2 rounded-xl border border-[#FEBC01] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editPopular}
                    onChange={(e) => setEditPopular(e.target.checked)}
                    className="accent-[#B80507]"
                  />
                  Popular Badge
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-800 bg-[#FFF8E1] px-3 py-2 rounded-xl border border-[#FEBC01] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editSpicy}
                    onChange={(e) => setEditSpicy(e.target.checked)}
                    className="accent-[#B80507]"
                  />
                  Spicy Badge
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#B80507] bg-[#FFF5F5] px-3 py-2 rounded-xl border border-[#B80507]/30 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editHidden}
                    onChange={(e) => setEditHidden(e.target.checked)}
                    className="accent-[#B80507]"
                  />
                  Hide from Website
                </label>
              </div>

              <div className="pt-3 border-t border-gray-100 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-3 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="flex-1 py-3 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] text-xs font-bold flex items-center justify-center gap-2 shadow transition cursor-pointer disabled:opacity-60"
                >
                  <Save size={15} />
                  <span>{savingEdit ? 'Saving...' : 'Save Changes Live'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Product Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#FEBC01]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#960405] via-[#B80507] to-[#960405] px-6 py-4 flex items-center justify-between border-b-2 border-[#FEBC01]">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FEBC01] block">
                  New Menu Item / Deal
                </span>
                <h3 className="font-serif italic text-xl font-bold text-white">
                  Add Product to Website
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-full bg-white/15 hover:bg-[#FEBC01] hover:text-[#8A0305] text-white transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateItem} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Item Name *
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Special Deal 27"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Price (Rs.) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-sm font-bold text-[#B80507] focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Ingredients, sides, deal contents..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Photo
                </label>
                <select
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                >
                  {PRESET_IMAGES.map((img) => (
                    <option key={img.path} value={img.path}>
                      {img.label} ({img.path})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-800 bg-[#FFF8E1] px-3 py-2 rounded-xl border border-[#FEBC01] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newPopular}
                    onChange={(e) => setNewPopular(e.target.checked)}
                    className="accent-[#B80507]"
                  />
                  Popular
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-800 bg-[#FFF8E1] px-3 py-2 rounded-xl border border-[#FEBC01] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newSpicy}
                    onChange={(e) => setNewSpicy(e.target.checked)}
                    className="accent-[#B80507]"
                  />
                  Spicy
                </label>
              </div>

              <div className="pt-3 border-t border-gray-100 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-3 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingNew}
                  className="flex-1 py-3 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] text-xs font-bold flex items-center justify-center gap-2 shadow transition cursor-pointer disabled:opacity-60"
                >
                  <Plus size={15} />
                  <span>{savingNew ? 'Adding...' : 'Add to Live Website'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

