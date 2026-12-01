'use client'

import { useState, useEffect, useRef } from 'react'
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  User,
  Flame,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Receipt,
  Truck
} from 'lucide-react'
import { CartItem, Item, OrderRecord } from '@/types'
import { items as defaultItems } from '@/data/menuData'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  cart: CartItem[]
  menuItems?: Item[]
  orderType: 'delivery' | 'pickup'
  selectedLocation: string
  deliveryFeeAmount?: number
  onChangeOrderType: (type: 'delivery' | 'pickup') => void
  onUpdateQuantity: (cartKey: string, newQuantity: number) => void
  onRemoveItem: (cartKey: string) => void
  onQuickAddItem: (item: Item) => void
  onClearCart: () => void
}

const UPSELL_IDS = ['ex5', 'ex8', 'ex4', 'ex7', 'ff1', 'ex1', 'dr3', 'dr5']

const getCartKey = (itemId: string, variantLabel?: string, instructions?: string) =>
  `${itemId}__${variantLabel || ''}__${instructions || ''}`

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  menuItems = defaultItems,
  orderType,
  selectedLocation,
  deliveryFeeAmount = 150,
  onChangeOrderType,
  onUpdateQuantity,
  onRemoveItem,
  onQuickAddItem,
  onClearCart
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart')
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({})
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null)
  const upsellScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      setErrorMsg('')
      if (cart.length > 0 && step === 'success') {
        setStep('cart')
        setConfirmedOrder(null)
      }
    }
  }, [isOpen, cart.length, step])

  if (!isOpen) return null

  const getItemUnitPrice = (ci: CartItem) =>
    ci.selectedVariant ? ci.selectedVariant.price : ci.item.price

  const subtotal = cart.reduce((acc, curr) => acc + getItemUnitPrice(curr) * curr.quantity, 0)
  const deliveryFee = orderType === 'delivery' && cart.length > 0 ? deliveryFeeAmount : 0
  const grandTotal = subtotal + deliveryFee

  const upsellItems = UPSELL_IDS.map((id) => menuItems.find((m) => m.id === id && !m.hidden)).filter(
    (m): m is Item => Boolean(m)
  )

  const handleCloseDrawer = () => {
    if (step === 'success') {
      setStep('cart')
      setConfirmedOrder(null)
    }
    onClose()
  }

  const handleAddMoreItems = () => {
    handleCloseDrawer()
    document.getElementById('Popular-Items')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollUpsell = (dir: 'left' | 'right') => {
    if (!upsellScrollRef.current) return
    upsellScrollRef.current.scrollBy({
      left: dir === 'left' ? -180 : 180,
      behavior: 'smooth'
    })
  }

  const toggleExpanded = (key: string) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          orderType,
          location: selectedLocation,
          address: orderType === 'delivery' ? `${address.trim()} (${selectedLocation})` : '',
          notes,
          items: cart.map((ci) => ({
            itemId: ci.item.id,
            quantity: ci.quantity,
            variantLabel: ci.selectedVariant?.label,
            instructions: ci.instructions
          }))
        })
      })

      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not place order. Please check your details.')
        return
      }

      setConfirmedOrder(data.order as OrderRecord)
      setStep('success')
      setCustomerName('')
      setCustomerPhone('')
      setAddress('')
      setNotes('')
      onClearCart()
    } catch {
      setErrorMsg('Network error. Please try again or call 0312-8456850.')
    } finally {
      setSubmitting(false)
    }
  }

  const buildWhatsAppSummaryUrl = (order: OrderRecord) => {
    const lines = [
      `*New Order: ${order.orderNumber}*`,
      `Name: ${order.customerName}`,
      `Phone: ${order.customerPhone}`,
      `Type: ${order.orderType.toUpperCase()}`,
      `Address: ${order.address}`,
      '',
      ...order.items.map(
        (i) =>
          `- ${i.quantity}x ${i.name}${i.variantLabel ? ` (${i.variantLabel})` : ''} = Rs. ${i.lineTotal}`
      ),
      '',
      `Total: Rs. ${order.total}`
    ]
    return `https://wa.me/923128456850?text=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm transition-opacity font-sans">
      <div className="absolute inset-0" onClick={handleCloseDrawer} />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-screen max-w-md bg-[#FFF6CC] shadow-2xl flex flex-col">
          {/* Bold Crimson Red Header Bar */}
          <div className="px-5 py-4 bg-gradient-to-r from-[#960405] via-[#B80507] to-[#960405] border-b-2 border-[#FEBC01] flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              {step === 'checkout' ? (
                <button
                  onClick={() => setStep('cart')}
                  className="p-2 bg-white/15 hover:bg-[#FEBC01] hover:text-[#8A0305] text-white rounded-full transition cursor-pointer"
                  title="Back to Cart"
                >
                  <ArrowLeft size={18} />
                </button>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-white/15 text-[#FEBC01] flex items-center justify-center">
                  <ShoppingBag size={19} />
                </div>
              )}
              <div>
                <h2 className="text-lg font-extrabold tracking-tight leading-none text-white">
                  {step === 'cart'
                    ? 'Your Cart'
                    : step === 'checkout'
                      ? 'Checkout Details'
                      : 'Order Confirmed'}
                </h2>
                {step !== 'cart' && (
                  <p className="text-[11px] text-[#FEBC01] mt-1 font-semibold">
                    {step === 'success' && confirmedOrder
                      ? confirmedOrder.orderNumber
                      : `${cart.length} item(s) selected`}
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={handleCloseDrawer}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-[#FEBC01] hover:text-[#8A0305] text-white flex items-center justify-center transition cursor-pointer"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>

          {step === 'cart' && (
            <>
              {/* Delivery / Pickup Switcher */}
              <div className="px-4 pt-3 pb-2 bg-[#FFF6CC]">
                <div className="bg-[#FFF0B3] p-1 rounded-xl flex gap-1 text-xs font-bold border border-[#FEBC01]/70">
                  <button
                    onClick={() => onChangeOrderType('delivery')}
                    className={`flex-1 py-2 rounded-lg transition cursor-pointer ${
                      orderType === 'delivery'
                        ? 'bg-[#B80507] text-[#FEBC01] shadow-sm'
                        : 'text-[#8A0305] hover:text-[#B80507]'
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    onClick={() => onChangeOrderType('pickup')}
                    className={`flex-1 py-2 rounded-lg transition cursor-pointer ${
                      orderType === 'pickup'
                        ? 'bg-[#B80507] text-[#FEBC01] shadow-sm'
                        : 'text-[#8A0305] hover:text-[#B80507]'
                    }`}
                  >
                    Takeaway / Pickup
                  </button>
                </div>
              </div>

              {/* Scrollable Cart Content */}
              <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
                {cart.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#FEBC01]/60 p-8 flex flex-col items-center justify-center text-center my-4 shadow-xs">
                    <div className="w-16 h-16 rounded-full bg-[#FFF3CC] text-[#B80507] flex items-center justify-center mb-3">
                      <ShoppingBag size={30} />
                    </div>
                    <p className="font-bold text-gray-900">Your cart is empty</p>
                    <p className="text-xs text-gray-500 mt-1 max-w-[220px]">
                      Add delicious rolls, deals, BBQ, or karahi from the menu to start your order.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((ci) => {
                      const { item, quantity, selectedVariant, instructions } = ci
                      const cartKey = getCartKey(item.id, selectedVariant?.label, instructions)
                      const unitPrice = getItemUnitPrice(ci)
                      const isExpanded = Boolean(expandedKeys[cartKey])

                      return (
                        <div
                          key={cartKey}
                          className="bg-white rounded-2xl border border-[#FEBC01]/60 shadow-xs p-3.5 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#FEBC01]/40"
                            />

                            <div className="flex-1 min-w-0">
                              <h4 className="font-extrabold text-sm text-[#2A0405] leading-snug">
                                {item.name}
                              </h4>

                              <div className="flex items-center gap-1.5 flex-wrap mt-1">
                                <span className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF3CC] text-[#B80507]">
                                  {selectedVariant ? selectedVariant.label : 'Regular'}
                                </span>
                                {instructions && (
                                  <span className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF5F5] text-[#8A0305] border border-[#B80507]/20 truncate max-w-[140px]">
                                    {instructions}
                                  </span>
                                )}
                              </div>

                              <p className="text-xs font-extrabold text-[#B80507] mt-1.5">
                                {unitPrice > 0
                                  ? `Rs. ${(unitPrice * quantity).toLocaleString()}`
                                  : 'Price on Call'}
                              </p>
                            </div>

                            {/* Pill Stepper */}
                            <div className="flex items-center gap-1.5 bg-[#FFFDF8] border border-[#FEBC01] rounded-full px-1.5 py-1 shrink-0 shadow-2xs">
                              <button
                                onClick={() => onUpdateQuantity(cartKey, quantity - 1)}
                                className="w-6 h-6 rounded-full hover:bg-[#FFF3CC] text-[#B80507] flex items-center justify-center transition cursor-pointer"
                                title={quantity === 1 ? 'Remove item' : 'Decrease'}
                              >
                                {quantity === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                              </button>
                              <span className="text-xs font-extrabold text-[#2A0405] w-4 text-center">
                                {quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(cartKey, quantity + 1)}
                                className="w-6 h-6 rounded-full hover:bg-[#FFF3CC] text-[#B80507] flex items-center justify-center transition cursor-pointer"
                                title="Increase"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          </div>

                          {/* View Add-ons / Details Toggle */}
                          <div className="flex items-center justify-between pt-1 border-t border-[#FEBC01]/25">
                            <button
                              type="button"
                              onClick={() => toggleExpanded(cartKey)}
                              className="text-[11px] font-bold text-[#B80507] inline-flex items-center gap-1 cursor-pointer hover:underline"
                            >
                              <span>View Details</span>
                              <ChevronDown
                                size={13}
                                className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                              />
                            </button>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(cartKey)}
                              className="text-[11px] font-semibold text-gray-400 hover:text-[#B80507] transition cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>

                          {isExpanded && (
                            <div className="text-[11px] text-gray-600 bg-[#FFFDF8] rounded-xl p-2.5 border border-[#FEBC01]/40 space-y-1">
                              <p>
                                <span className="font-bold text-[#2A0405]">Unit Price:</span>{' '}
                                {unitPrice > 0 ? `Rs. ${unitPrice.toLocaleString()}` : 'Price on Call'}
                              </p>
                              <p>
                                <span className="font-bold text-[#2A0405]">Preference / Notes:</span>{' '}
                                {instructions || 'Standard preparation'}
                              </p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Dashed "+ Add more items" Button */}
                <button
                  type="button"
                  onClick={handleAddMoreItems}
                  className="w-full py-3 rounded-2xl border-2 border-dashed border-[#B80507]/35 bg-white hover:bg-[#FFF8E1] text-[#B80507] font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Plus size={15} />
                  <span>Add more items</span>
                </button>

                {/* Popular with your order (Upsell Strip) */}
                {upsellItems.length > 0 && (
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-4 rounded-full bg-[#B80507]" />
                        <Flame size={15} className="text-[#B80507]" />
                        <h3 className="text-sm font-extrabold text-[#2A0405]">
                          Popular with your order
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => scrollUpsell('left')}
                          className="w-7 h-7 rounded-full bg-[#FFF0B3] hover:bg-[#FEBC01] text-[#B80507] flex items-center justify-center transition cursor-pointer"
                          title="Scroll left"
                        >
                          <ChevronLeft size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollUpsell('right')}
                          className="w-7 h-7 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] flex items-center justify-center transition cursor-pointer shadow-xs"
                          title="Scroll right"
                        >
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>

                    <div
                      ref={upsellScrollRef}
                      className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
                    >
                      {upsellItems.map((upItem) => (
                        <div
                          key={upItem.id}
                          className="w-28 shrink-0 bg-white rounded-2xl p-2 border border-[#FEBC01]/50 shadow-xs space-y-1.5"
                        >
                          <div className="relative h-20 w-full rounded-xl overflow-hidden bg-[#FFF8E1]">
                            <img
                              src={upItem.image}
                              alt={upItem.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => onQuickAddItem(upItem)}
                              className="absolute right-1.5 bottom-1.5 w-6 h-6 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] flex items-center justify-center shadow ring-1 ring-[#FEBC01] transition hover:scale-110 cursor-pointer"
                              title={`Add ${upItem.name}`}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <div>
                            <p className="text-xs font-extrabold text-[#2A0405]">
                              {upItem.price > 0 ? `Rs. ${upItem.price}` : 'On Call'}
                            </p>
                            <p className="text-[11px] font-semibold text-gray-600 truncate">
                              {upItem.name}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Summary Box + Checkout Button */}
                {cart.length > 0 && (
                  <div className="space-y-3 pt-1 pb-3">
                    <div className="bg-white rounded-2xl border border-[#FEBC01]/60 p-4 shadow-xs space-y-2.5 text-xs">
                      <div className="flex items-center justify-between text-gray-700">
                        <span className="inline-flex items-center gap-2 font-semibold">
                          <Receipt size={15} className="text-[#B80507]" /> Total
                        </span>
                        <span className="font-extrabold text-[#2A0405]">
                          Rs. {subtotal.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-gray-700">
                        <span className="inline-flex items-center gap-2 font-semibold">
                          <Truck size={15} className="text-[#B80507]" /> Delivery Fee
                        </span>
                        <span className="font-extrabold text-[#2A0405]">
                          {orderType === 'delivery' ? `Rs. ${deliveryFee}` : 'Free (Pick-Up)'}
                        </span>
                      </div>

                      <div className="pt-2.5 border-t border-[#FEBC01]/40 flex items-center justify-between text-sm">
                        <span className="font-extrabold text-[#2A0405]">Grand Total</span>
                        <span className="font-extrabold text-base text-[#B80507]">
                          Rs. {grandTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setStep('checkout')}
                      className="w-full bg-gradient-to-r from-[#960405] via-[#B80507] to-[#D91417] hover:from-[#7A0304] hover:to-[#B80507] text-[#FEBC01] py-3.5 rounded-full font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
                    >
                      <span>Checkout</span>
                      <ArrowRight size={17} />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {step === 'checkout' && (
            <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col overflow-hidden bg-white">
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-[#FFF5F5] border border-[#B80507]/30 text-xs font-semibold text-[#B80507]">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-3 text-[#B80507]/70" />
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ali Raza"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-3 text-[#B80507]/70" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                    />
                  </div>
                </div>

                {orderType === 'delivery' ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Complete Street Address ({selectedLocation}) *
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3.5 top-3 text-[#B80507]/70" />
                      <textarea
                        required
                        minLength={5}
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House #, Street #, Sector / Block, Landmark..."
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-[#FFF8E1] border border-[#FEBC01]/60 text-xs text-gray-800">
                    <span className="font-bold text-[#B80507] block mb-0.5">
                      Takeaway / Pick-Up Address
                    </span>
                    Shop #9, Malir 15, Muhabbat Nagar, Karachi (Pay at Counter)
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Spice preference, extra raita, ring bell on arrival..."
                    className="w-full p-3 rounded-xl border border-[#FEBC01]/70 bg-[#FFFDF8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-[#FFF8E1] border border-[#FEBC01]/60 text-xs space-y-1">
                  <div className="flex justify-between text-gray-600">
                    <span>Payment Method</span>
                    <span className="font-bold text-gray-900">
                      {orderType === 'delivery' ? 'Cash on Delivery' : 'Cash at Counter'}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span>Rs. {deliveryFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm text-[#B80507] pt-1.5 border-t border-[#FEBC01]/50">
                    <span>Payable Total</span>
                    <span>Rs. {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[#FEBC01]/40 bg-[#FFF8E1]">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-[#960405] via-[#B80507] to-[#D91417] hover:from-[#7A0304] hover:to-[#B80507] disabled:opacity-60 text-[#FEBC01] py-3.5 rounded-full font-extrabold flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Order (Rs. {grandTotal.toLocaleString()})</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 'success' && confirmedOrder && (
            <div className="flex-1 overflow-y-auto p-6 bg-white flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FFF3CC] text-[#B80507] border-2 border-[#FEBC01] flex items-center justify-center">
                <CheckCircle2 size={36} />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B80507]">
                  Order Received
                </span>
                <h3 className="font-serif italic text-2xl font-bold text-gray-900 mt-1">
                  Thank You, {confirmedOrder.customerName}!
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Order <strong className="text-gray-900">{confirmedOrder.orderNumber}</strong> has
                  been sent to Hot N Tasty Roll kitchen.
                </p>
              </div>

              <div className="w-full bg-[#FFF8E1] rounded-2xl p-4 border border-[#FEBC01]/60 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order #</span>
                  <span className="font-bold text-[#B80507]">{confirmedOrder.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone</span>
                  <span className="font-semibold text-gray-900">{confirmedOrder.customerPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type</span>
                  <span className="font-semibold text-gray-900 uppercase">
                    {confirmedOrder.orderType}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#FEBC01]/40 space-y-1">
                  {confirmedOrder.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between text-gray-700">
                      <span>
                        {it.quantity}x {it.name}
                        {it.variantLabel ? ` (${it.variantLabel})` : ''}
                        {it.instructions ? ` — ${it.instructions}` : ''}
                      </span>
                      <span className="font-semibold">
                        {it.lineTotal > 0 ? `Rs. ${it.lineTotal.toLocaleString()}` : 'Call'}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold text-sm text-[#B80507] pt-2 border-t border-[#FEBC01]/40">
                  <span>Grand Total</span>
                  <span>Rs. {confirmedOrder.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="w-full space-y-2.5 pt-2">
                <a
                  href={buildWhatsAppSummaryUrl(confirmedOrder)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition"
                >
                  Send Order Copy on WhatsApp (0312-8456850)
                </a>
                <button
                  onClick={handleCloseDrawer}
                  className="w-full py-3 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold text-xs transition cursor-pointer"
                >
                  Continue Browsing Menu
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
