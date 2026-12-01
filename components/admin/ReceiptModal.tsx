'use client'

import { Printer, X, CheckCircle2 } from 'lucide-react'
import { OrderRecord } from '@/types'

interface ReceiptModalProps {
  order: OrderRecord | null
  onClose: () => void
}

function formatReceiptTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      timeZone: 'Asia/Karachi',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function ReceiptModal({ order, onClose }: ReceiptModalProps) {
  if (!order) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-[#FEBC01]/50">
        {/* Top Modal Action Bar (Hidden when printing) */}
        <div className="no-print flex items-center justify-between px-5 py-3.5 bg-[#B80507] text-white">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-[#FEBC01]" />
            <span className="font-extrabold text-sm">Thermal POS Receipt — {order.orderNumber}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            aria-label="Close receipt preview"
          >
            <X size={16} />
          </button>
        </div>

        {/* Printable 80mm Receipt Paper */}
        <div className="p-5 bg-[#F8FAFC] max-h-[70vh] overflow-y-auto flex justify-center">
          <div className="print-receipt-area w-full max-w-[320px] bg-white border border-dashed border-gray-300 rounded-2xl p-5 font-mono text-gray-900 shadow-sm">
            <div className="text-center border-b border-dashed border-gray-300 pb-3 mb-3">
              <h2 className="text-lg font-black tracking-tight uppercase text-[#B80507]">
                Hot N Tasty Roll
              </h2>
              <p className="text-[11px] text-gray-600 mt-0.5">
                Shop #9, Malir 15, Muhabbat Nagar, Karachi
              </p>
              <p className="text-[11px] text-gray-600">Tel: 0312-8456850</p>
            </div>

            <div className="text-[11px] space-y-1 border-b border-dashed border-gray-300 pb-3 mb-3">
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Order #</span>
                <span className="font-bold">{order.orderNumber}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Date</span>
                <span className="text-right">{formatReceiptTime(order.createdAt)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Type</span>
                <span className="font-bold uppercase">{order.orderType}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Customer</span>
                <span className="font-semibold text-right truncate max-w-[170px]">
                  {order.customerName}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Phone</span>
                <span>{order.customerPhone}</span>
              </div>
              {order.orderType === 'delivery' && (
                <div className="pt-1 text-[10px] text-gray-600">
                  <span className="font-bold">Addr:</span> {order.address}
                </div>
              )}
            </div>

            <div className="border-b border-dashed border-gray-300 pb-3 mb-3 space-y-2 text-[11px]">
              <div className="flex justify-between text-[10px] font-bold uppercase text-gray-500">
                <span>Item</span>
                <span>Amount</span>
              </div>
              {order.items.map((item, idx) => (
                <div key={`${item.itemId}-${idx}`} className="space-y-0.5">
                  <div className="flex justify-between gap-2">
                    <span className="font-semibold leading-snug">
                      {item.quantity}x {item.name}
                      {item.variantLabel ? ` (${item.variantLabel})` : ''}
                    </span>
                    <span className="font-bold shrink-0">
                      {item.lineTotal === 0 ? 'Call' : `Rs.${item.lineTotal.toLocaleString()}`}
                    </span>
                  </div>
                  {item.instructions && (
                    <p className="text-[10px] text-gray-500 pl-2">Note: {item.instructions}</p>
                  )}
                </div>
              ))}
            </div>

            {order.notes && (
              <div className="border-b border-dashed border-gray-300 pb-2.5 mb-2.5 text-[10px] text-gray-700">
                <span className="font-bold">Kitchen Note:</span> {order.notes}
              </div>
            )}

            <div className="space-y-1 text-[12px] border-b border-dashed border-gray-300 pb-3 mb-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>Rs. {order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span>Rs. {order.deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-black pt-1 text-[#B80507]">
                <span>TOTAL ({order.paymentMethod.toUpperCase()})</span>
                <span>Rs. {order.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="text-center text-[10px] text-gray-500 space-y-0.5">
              <p className="font-bold text-gray-700 uppercase">Thank You For Ordering!</p>
              <p>Fresh & Hot off the Grill</p>
              <p className="pt-1 text-[9px]">Powered by Orvex360</p>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="no-print px-5 py-4 bg-white border-t border-gray-200 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-sm hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 py-2.5 rounded-xl bg-[#B80507] hover:bg-[#960405] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Printer size={16} />
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  )
}
