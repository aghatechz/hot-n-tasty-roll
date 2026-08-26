'use client'

import { useState } from 'react'
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react'
import { CartItem } from '@/types'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  cart: CartItem[]
  onUpdateQuantity: (id: string, delta: number) => void
  onRemoveItem: (id: string) => void
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem
}: CartDrawerProps) {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery')

  if (!isOpen) return null

  const subtotal = cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0)
  const deliveryFee = orderType === 'delivery' && cart.length > 0 ? 150 : 0
  const grandTotal = subtotal + deliveryFee

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#FAF6F0]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#c4a16c]/10 text-[#c4a16c] rounded-full">
                <ShoppingBag size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Your Order</h2>
                <p className="text-xs text-gray-500">{cart.length} item(s) selected</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-200 text-gray-500 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Delivery / Pickup Switch */}
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <div className="bg-gray-200 p-1 rounded-xl flex gap-1 text-sm font-semibold">
              <button
                onClick={() => setOrderType('delivery')}
                className={`flex-1 py-2 rounded-lg transition ${
                  orderType === 'delivery'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🚴 Delivery
              </button>
              <button
                onClick={() => setOrderType('pickup')}
                className={`flex-1 py-2 rounded-lg transition ${
                  orderType === 'pickup'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🛍️ Takeaway / Pickup
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
                <ShoppingBag size={56} className="text-gray-300 mb-3 stroke-[1.5]" />
                <p className="font-semibold text-gray-600">Your cart is empty</p>
                <p className="text-sm text-gray-400 mt-1 max-w-[220px]">
                  Add delicious food items from the menu to start your order.
                </p>
              </div>
            ) : (
              cart.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 truncate">{item.name}</h4>
                    <p className="text-xs text-[#c4a16c] font-bold mt-1">
                      Rs. {item.price * quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="p-1 rounded hover:bg-white text-gray-700 transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="p-1 rounded hover:bg-white text-gray-700 transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-[#FAF6F0] space-y-3">
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">Rs. {subtotal}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-gray-800">Rs. {deliveryFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Grand Total</span>
                  <span className="text-[#c4a16c]">Rs. {grandTotal}</span>
                </div>
              </div>

              <button
                onClick={() => alert('Order Placed Successfully! Thank you for ordering from Pathan.')}
                className="w-full bg-[#c4a16c] hover:bg-[#b5905b] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
