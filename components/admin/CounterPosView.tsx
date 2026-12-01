'use client'

import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  StickyNote,
  UserCheck,
  ShoppingBag,
  Truck,
  Store,
  SlidersHorizontal,
  Check,
  Flame,
  Star,
  Banknote,
  Smartphone,
  CreditCard,
  Wallet
} from 'lucide-react'
import { Item, ItemVariant, OrderRecord, PaymentMethod } from '@/types'

export type PosCartEntry = {
  key: string
  item: Item
  selectedVariant?: ItemVariant
  quantity: number
}

interface CounterPosViewProps {
  catalogItems: Item[]
  recentOrders: OrderRecord[]
  deliveryFee: number
  cart: PosCartEntry[]
  onAddItem: (item: Item, variant?: ItemVariant) => void
  onUpdateQty: (key: string, delta: number) => void
  onRemoveItem: (key: string) => void
  onClearCart: () => void
  onOrderCreated: (order: OrderRecord) => void
}

type FeedTab = 'all' | 'popular' | 'recent'
type PriceFilter = 'all' | 'under350' | '350to800' | 'over800'
type SortMode = 'default' | 'price-asc' | 'price-desc'

const POS_PAGE_SIZE = 24

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; sub: string; icon: React.ReactNode }[] = [
  { id: 'cash', label: 'Cash', sub: 'Counter / COD', icon: <Banknote size={15} /> },
  { id: 'easypaisa', label: 'EasyPaisa', sub: 'Mobile Wallet', icon: <Smartphone size={15} /> },
  { id: 'jazzcash', label: 'JazzCash', sub: 'Mobile Wallet', icon: <Wallet size={15} /> },
  { id: 'card', label: 'Card / Bank', sub: 'POS / IBFT', icon: <CreditCard size={15} /> }
]

export default function CounterPosView({
  catalogItems,
  recentOrders,
  deliveryFee,
  cart,
  onAddItem,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderCreated
}: CounterPosViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [feedTab, setFeedTab] = useState<FeedTab>('all')
  const [menuQuery, setMenuQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all')
  const [popularOnly, setPopularOnly] = useState(false)
  const [spicyOnly, setSpicyOnly] = useState(false)
  const [sortMode, setSortMode] = useState<SortMode>('default')
  const [visibleLimit, setVisibleLimit] = useState(POS_PAGE_SIZE)

  const [selectedVariantMap, setSelectedVariantMap] = useState<Record<string, ItemVariant>>({})
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({})

  // Invoice & Order metadata
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [customerName, setCustomerName] = useState('Walk-In Customer')
  const [customerPhone, setCustomerPhone] = useState('03000000000')
  const [address, setAddress] = useState('')
  const [showNoteInput, setShowNoteInput] = useState(false)
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const visibleItems = useMemo(() => catalogItems.filter((i) => !i.hidden), [catalogItems])

  // Build Explore Categories thumbnail chips
  const categoryChips = useMemo(() => {
    const firstImgByCat = new Map<string, string>()
    for (const item of visibleItems) {
      if (!firstImgByCat.has(item.category)) {
        firstImgByCat.set(item.category, item.image)
      }
    }
    const entries = Array.from(firstImgByCat.entries()).map(([name, img]) => ({ name, img }))
    return [{ name: 'All', img: '/logo.png' }, ...entries]
  }, [visibleItems])

  // Recent ordered item IDs ordered chronologically from recentOrders
  const recentItemIds = useMemo(() => {
    const orderedIds: string[] = []
    const seen = new Set<string>()
    for (const ord of recentOrders) {
      for (const line of ord.items) {
        if (!seen.has(line.itemId)) {
          seen.add(line.itemId)
          orderedIds.push(line.itemId)
        }
      }
    }
    return orderedIds
  }, [recentOrders])

  const activeFilterCount =
    (priceFilter !== 'all' ? 1 : 0) +
    (popularOnly ? 1 : 0) +
    (spicyOnly ? 1 : 0) +
    (sortMode !== 'default' ? 1 : 0)

  const filteredMenu = useMemo(() => {
    const q = menuQuery.trim().toLowerCase()
    const recentRank = new Map<string, number>()
    recentItemIds.forEach((id, idx) => recentRank.set(id, idx))

    const list = visibleItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false
      if (feedTab === 'popular' && !item.isPopular) return false
      if (feedTab === 'recent' && !recentRank.has(item.id)) return false
      if (popularOnly && !item.isPopular) return false
      if (spicyOnly && !item.isSpicy) return false

      const effectivePrice =
        item.variants && item.variants.length > 0 ? item.variants[0].price : item.price
      if (priceFilter === 'under350' && (effectivePrice === 0 || effectivePrice >= 350)) return false
      if (priceFilter === '350to800' && (effectivePrice < 350 || effectivePrice > 800)) return false
      if (priceFilter === 'over800' && effectivePrice <= 800) return false

      if (q && !item.name.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
        return false
      }
      return true
    })

    if (feedTab === 'recent') {
      list.sort((a, b) => (recentRank.get(a.id) ?? 9999) - (recentRank.get(b.id) ?? 9999))
    } else if (sortMode === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (sortMode === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    }

    return list
  }, [
    visibleItems,
    selectedCategory,
    feedTab,
    recentItemIds,
    popularOnly,
    spicyOnly,
    priceFilter,
    menuQuery,
    sortMode
  ])

  const displayedMenu = useMemo(
    () => filteredMenu.slice(0, visibleLimit),
    [filteredMenu, visibleLimit]
  )

  const selectedCount = useMemo(
    () => Object.values(checkedIds).filter(Boolean).length,
    [checkedIds]
  )

  const toggleChecked = (itemId: string) => {
    setCheckedIds((prev) => ({ ...prev, [itemId]: !prev[itemId] }))
  }

  const handleBulkAddSelected = () => {
    const mapById = new Map(visibleItems.map((i) => [i.id, i]))
    Object.entries(checkedIds).forEach(([id, isChecked]) => {
      if (!isChecked) return
      const item = mapById.get(id)
      if (!item) return
      const activeVariant =
        item.variants && item.variants.length > 0
          ? selectedVariantMap[item.id] || item.variants[0]
          : undefined
      onAddItem(item, activeVariant)
    })
    setCheckedIds({})
  }

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, entry) => {
        const unitPrice = entry.selectedVariant ? entry.selectedVariant.price : entry.item.price
        return sum + unitPrice * entry.quantity
      }, 0),
    [cart]
  )

  const appliedFee = orderType === 'delivery' ? deliveryFee : 0
  const grandTotal = subtotal + appliedFee

  const handleCheckout = async () => {
    if (cart.length === 0 || submitting) return
    setErrorMsg('')
    setSubmitting(true)
    try {
      const payload = {
        customerName: customerName.trim() || 'Walk-In Customer',
        customerPhone: customerPhone.trim() || '03000000000',
        orderType,
        paymentMethod,
        location: 'Shop #9, Malir 15, Muhabbat Nagar, Karachi',
        address: orderType === 'delivery' ? address.trim() : 'Counter Walk-In / Self Pick-Up',
        notes: notes.trim(),
        items: cart.map((entry) => ({
          itemId: entry.item.id,
          quantity: entry.quantity,
          variantLabel: entry.selectedVariant?.label
        }))
      }

      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not place order.')
        return
      }

      onClearCart()
      setNotes('')
      setShowNoteInput(false)
      if (orderType === 'delivery') setAddress('')
      onOrderCreated(data.order)
    } catch {
      setErrorMsg('Network error creating counter order.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left/Main Menu Browser (Foodislice Explore Categories + Filter + Popular/Recent + Bulk Cards) */}
      <div className="lg:col-span-7 xl:col-span-8 space-y-4">
        {/* Search Bar + Filter Popover Row (Foodislice Style) */}
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm p-4 space-y-3.5 relative">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={menuQuery}
                onChange={(e) => {
                  setMenuQuery(e.target.value)
                  setVisibleLimit(POS_PAGE_SIZE)
                }}
                placeholder="Search food, rolls, Bar B.Q, deals..."
                className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-[#F8FAFC] border border-gray-200 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B80507]"
              />
            </div>

            <button
              type="button"
              onClick={() => setFilterOpen((o) => !o)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors shrink-0 ${
                filterOpen || activeFilterCount > 0
                  ? 'bg-[#B80507] text-[#FEBC01] shadow-sm'
                  : 'bg-[#FFF5F5] text-[#B80507] border border-[#B80507]/20 hover:bg-[#FFE6E6]'
              }`}
            >
              <SlidersHorizontal size={14} />
              Filter
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-white text-[#B80507] text-[10px] font-black">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Filter Dropdown Panel */}
          {filterOpen && (
            <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/60 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1.5">Price Range</label>
                  <select
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 font-semibold"
                  >
                    <option value="all">All Prices</option>
                    <option value="under350">Under Rs. 350</option>
                    <option value="350to800">Rs. 350 – Rs. 800</option>
                    <option value="over800">Above Rs. 800 (Deals &amp; BBQ)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-600 mb-1.5">Sort Items</label>
                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 font-semibold"
                  >
                    <option value="default">Default Menu Order</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>

                <div className="flex flex-col justify-end gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPopularOnly((v) => !v)}
                      className={`flex-1 py-2 px-2.5 rounded-xl font-bold border inline-flex items-center justify-center gap-1 ${
                        popularOnly
                          ? 'bg-[#FEBC01] border-[#E5A800] text-[#7A0305]'
                          : 'bg-white border-gray-200 text-gray-600'
                      }`}
                    >
                      <Star size={12} /> Popular
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpicyOnly((v) => !v)}
                      className={`flex-1 py-2 px-2.5 rounded-xl font-bold border inline-flex items-center justify-center gap-1 ${
                        spicyOnly
                          ? 'bg-[#B80507] border-[#B80507] text-white'
                          : 'bg-white border-gray-200 text-gray-600'
                      }`}
                    >
                      <Flame size={12} /> Spicy
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-gray-500">
                  Showing {filteredMenu.length} matching items
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPriceFilter('all')
                    setPopularOnly(false)
                    setSpicyOnly(false)
                    setSortMode('default')
                  }}
                  className="text-[11px] font-bold text-[#B80507] hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}

          {/* Explore Categories Multi-Chip Grid (Foodislice Style) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#1E0505]">Explore Categories</span>
              <span className="text-[11px] font-semibold text-gray-400">
                {categoriesCountLabel(categoryChips.length - 1)}
              </span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categoryChips.map((chip) => {
                const isSelected = selectedCategory === chip.name
                return (
                  <button
                    key={chip.name}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(chip.name)
                      setVisibleLimit(POS_PAGE_SIZE)
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                      isSelected
                        ? 'bg-[#FFF5F5] border-[#B80507] text-[#B80507] shadow-sm'
                        : 'bg-[#F8FAFC] border-gray-200/80 text-gray-700 hover:border-[#FEBC01] hover:bg-white'
                    }`}
                  >
                    <img
                      src={chip.img}
                      alt={chip.name}
                      className="w-6 h-6 rounded-lg object-cover shrink-0 bg-white border border-gray-100"
                    />
                    <span>{chip.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Popular | Recent | All Menu Underline Tabs + Bulk Add Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap px-1">
          <div className="flex items-center gap-5 border-b border-gray-200">
            {(
              [
                { id: 'all', label: 'All Menu' },
                { id: 'popular', label: 'Popular' },
                { id: 'recent', label: `Recent (${recentItemIds.length})` }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFeedTab(tab.id)
                  setVisibleLimit(POS_PAGE_SIZE)
                }}
                className={`pb-2 text-xs font-extrabold border-b-2 transition-colors -mb-[1px] ${
                  feedTab === tab.id
                    ? 'border-[#B80507] text-[#B80507]'
                    : 'border-transparent text-gray-500 hover:text-[#1E0505]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {selectedCount > 0 && (
            <button
              type="button"
              onClick={handleBulkAddSelected}
              className="px-3.5 py-1.5 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Plus size={13} /> Add Selected ({selectedCount}) to Invoice
            </button>
          )}
        </div>

        {/* Foodislice Cards Grid */}
        {displayedMenu.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 text-xs font-semibold text-gray-500">
            {feedTab === 'recent'
              ? 'No recent orders found yet. Switch to All Menu or Popular to build an invoice!'
              : 'No menu items match the current search or filters.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {displayedMenu.map((item) => {
              const activeVariant =
                item.variants && item.variants.length > 0
                  ? selectedVariantMap[item.id] || item.variants[0]
                  : undefined
              const displayPrice = activeVariant ? activeVariant.price : item.price
              const isChecked = Boolean(checkedIds[item.id])

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border p-3.5 flex flex-col justify-between transition-all shadow-sm ${
                    isChecked
                      ? 'border-[#B80507] ring-1 ring-[#B80507]/25 bg-[#FFFDFC]'
                      : 'border-gray-200/80 hover:border-[#FEBC01]'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F8FAFC] mb-2.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Foodislice Multi-Select Checkbox */}
                      <button
                        type="button"
                        onClick={() => toggleChecked(item.id)}
                        aria-label={`Select ${item.name} for bulk add`}
                        className={`absolute top-2 left-2 w-6 h-6 rounded-lg border flex items-center justify-center transition-colors shadow-sm ${
                          isChecked
                            ? 'bg-[#B80507] border-[#B80507] text-[#FEBC01]'
                            : 'bg-white/95 border-gray-300 text-transparent hover:border-[#B80507]'
                        }`}
                      >
                        <Check size={13} strokeWidth={3} />
                      </button>

                      {item.isPopular && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#FEBC01] text-[#7A0305] text-[10px] font-extrabold">
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-extrabold text-[#1E0505] line-clamp-2 leading-snug">
                      {item.name}
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-1">
                      <span className="text-sm font-black text-[#B80507]">
                        {displayPrice === 0 ? 'Call' : `Rs. ${displayPrice.toLocaleString()}`}
                      </span>
                      <span className="text-[10px] font-semibold text-gray-400 truncate max-w-[110px]">
                        {item.category}
                      </span>
                    </div>

                    {item.variants && item.variants.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.variants.map((v) => (
                          <button
                            key={v.label}
                            type="button"
                            onClick={() =>
                              setSelectedVariantMap((prev) => ({ ...prev, [item.id]: v }))
                            }
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors ${
                              activeVariant?.label === v.label
                                ? 'bg-[#FFF3CC] border-[#FEBC01] text-[#7A0305]'
                                : 'bg-gray-50 border-gray-200 text-gray-500'
                            }`}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Dual Buttons (Foodislice Style) */}
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => toggleChecked(item.id)}
                      className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-colors ${
                        isChecked
                          ? 'bg-[#FFF5F5] border-[#B80507] text-[#B80507]'
                          : 'bg-[#F8FAFC] border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {isChecked ? 'Selected' : 'Select'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddItem(item, activeVariant)}
                      className="py-2 px-2 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] text-[11px] font-extrabold transition-colors"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {filteredMenu.length > visibleLimit && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setVisibleLimit((n) => n + POS_PAGE_SIZE)}
              className="px-5 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-extrabold text-[#B80507] hover:bg-[#FFF5F5] shadow-sm"
            >
              Show More ({filteredMenu.length - visibleLimit} remaining)
            </button>
          </div>
        )}
      </div>

      {/* Right Panel: Invoice & Payment Method Selector (Foodislice + PosyMart Fusion) */}
      <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-3xl border border-gray-200/80 shadow-sm p-5 space-y-4 lg:sticky lg:top-20">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-[#1E0505]">Invoice</h2>
            <p className="text-[11px] text-gray-500">Live Counter &amp; Phone Billing</p>
          </div>
          <div className="inline-flex rounded-xl bg-[#F4F5F7] p-1">
            <button
              type="button"
              onClick={() => setOrderType('pickup')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                orderType === 'pickup' ? 'bg-[#B80507] text-white shadow-sm' : 'text-gray-600'
              }`}
            >
              <Store size={12} /> Walk-In
            </button>
            <button
              type="button"
              onClick={() => setOrderType('delivery')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                orderType === 'delivery' ? 'bg-[#B80507] text-white shadow-sm' : 'text-gray-600'
              }`}
            >
              <Truck size={12} /> Delivery
            </button>
          </div>
        </div>

        {/* Invoice Items */}
        <div className="max-h-56 overflow-y-auto divide-y divide-gray-100 pr-1">
          {cart.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-[#FFF5F5] text-[#B80507] flex items-center justify-center mx-auto">
                <ShoppingBag size={20} />
              </div>
              <p className="text-xs font-bold text-gray-700">Invoice is empty</p>
              <p className="text-[11px] text-gray-400">
                Click &ldquo;Order Now&rdquo; or multi-select items
              </p>
            </div>
          ) : (
            cart.map((entry) => {
              const unitPrice = entry.selectedVariant ? entry.selectedVariant.price : entry.item.price
              const lineTotal = unitPrice * entry.quantity
              return (
                <div key={entry.key} className="py-2.5 flex items-center gap-2.5">
                  <img
                    src={entry.item.image}
                    alt={entry.item.name}
                    className="w-10 h-10 rounded-xl object-cover shrink-0 border border-gray-100"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#1E0505] truncate">{entry.item.name}</p>
                    <p className="text-[10px] text-gray-500">
                      {entry.selectedVariant ? `${entry.selectedVariant.label} • ` : ''}
                      {unitPrice === 0 ? 'Call' : `Rs. ${unitPrice.toLocaleString()}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 bg-[#F8FAFC] border border-gray-200 rounded-xl px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(entry.key, -1)}
                      className="w-5 h-5 rounded-md hover:bg-white text-gray-700 flex items-center justify-center"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="text-xs font-extrabold w-4 text-center">{entry.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(entry.key, 1)}
                      className="w-5 h-5 rounded-md hover:bg-white text-[#B80507] flex items-center justify-center"
                      aria-label="Increase quantity"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  <span className="text-xs font-extrabold text-[#1E0505] w-16 text-right shrink-0">
                    {lineTotal === 0 ? 'Call' : `Rs.${lineTotal}`}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(entry.key)}
                    className="text-gray-400 hover:text-red-600 p-1"
                    aria-label="Remove item"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              )
            })
          )}
        </div>

        {/* Customer Info + Note */}
        <div className="space-y-2 pt-2 border-t border-gray-100">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowNoteInput((s) => !s)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B80507] bg-[#FFF5F5] px-2.5 py-1.5 rounded-xl hover:bg-[#FFE8E8]"
            >
              <StickyNote size={12} /> {showNoteInput ? 'Hide Note' : '+ Add Note'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCustomerName('Walk-In Customer')
                setCustomerPhone('03000000000')
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8A5A00] bg-[#FFF8E1] px-2.5 py-1.5 rounded-xl hover:bg-[#FFF0B8]"
            >
              <UserCheck size={12} /> Walk-In Guest
            </button>
          </div>

          {showNoteInput && (
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Kitchen note (e.g. extra chutney, spicy)"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
          )}

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer name"
              className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
            <input
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="03XX-XXXXXXX"
              className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
          </div>

          {orderType === 'delivery' && (
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Complete delivery address"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
          )}
        </div>

        {/* Dashed Payment Summary Box (Foodislice Style) */}
        <div className="rounded-2xl border border-dashed border-gray-300 bg-[#FFFDF8] p-3.5 space-y-1.5 text-xs">
          <p className="text-[11px] font-extrabold text-[#1E0505] mb-1">Payment Summary</p>
          <div className="flex justify-between text-gray-600">
            <span>Sub Total</span>
            <span className="font-bold text-gray-800">Rs. {subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Delivery Fee</span>
            <span className="font-bold text-gray-800">Rs. {appliedFee.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pt-1.5 border-t border-dashed border-gray-300">
            <span className="text-xs font-extrabold text-[#1E0505]">Total Payment</span>
            <span className="text-lg font-black text-[#B80507]">Rs. {grandTotal.toLocaleString()}</span>
          </div>
        </div>

        {/* 2x2 Payment Method Grid (Foodislice Style) */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#1E0505]">Payment Method</p>
          <div className="grid grid-cols-2 gap-2">
            {PAYMENT_OPTIONS.map((opt) => {
              const active = paymentMethod === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                    active
                      ? 'border-[#B80507] bg-[#FFF5F5] text-[#B80507] shadow-sm'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-[#FEBC01]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#B80507] text-[#FEBC01]' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {opt.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold leading-tight truncate">{opt.label}</p>
                    <p className="text-[9px] text-gray-400 truncate">{opt.sub}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {errorMsg && (
          <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[11px] font-bold text-red-700">
            {errorMsg}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={cart.length === 0 || submitting}
            onClick={onClearCart}
            className="px-4 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors disabled:opacity-40"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={cart.length === 0 || submitting}
            onClick={handleCheckout}
            className="flex-1 py-3 px-4 rounded-2xl bg-[#B80507] hover:bg-[#960405] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-40"
          >
            <Printer size={15} className="text-[#FEBC01]" />
            {submitting ? 'Placing...' : `Place Order • Rs. ${grandTotal.toLocaleString()}`}
          </button>
        </div>
      </div>
    </div>
  )
}

function categoriesCountLabel(count: number): string {
  return `${count} categories`
}
