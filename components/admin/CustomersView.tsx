'use client'

import { useMemo, useState } from 'react'
import { Users, Search, Phone, ShoppingBag, Repeat, ArrowUpRight } from 'lucide-react'
import { OrderRecord } from '@/types'

interface CustomersViewProps {
  orders: OrderRecord[]
  onInspectCustomer: (searchTerm: string) => void
}

interface CustomerProfile {
  key: string
  name: string
  phone: string
  validOrdersCount: number
  totalOrdersCount: number
  totalSpent: number
  lastOrderAt: string
  favoriteItem: string
}

function formatDateShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      timeZone: 'Asia/Karachi',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function CustomersView({ orders, onInspectCustomer }: CustomersViewProps) {
  const [query, setQuery] = useState('')

  const customers = useMemo<CustomerProfile[]>(() => {
    const map = new Map<
      string,
      {
        name: string
        phone: string
        validOrdersCount: number
        totalOrdersCount: number
        totalSpent: number
        lastOrderAt: string
        itemCounts: Map<string, number>
      }
    >()

    for (const order of orders) {
      const digits = order.customerPhone.replace(/[^0-9]/g, '')
      const key = digits.length >= 7 ? digits : order.customerName.trim().toLowerCase()
      const existing = map.get(key)

      if (!existing) {
        const itemCounts = new Map<string, number>()
        for (const item of order.items) {
          itemCounts.set(item.name, (itemCounts.get(item.name) || 0) + item.quantity)
        }
        map.set(key, {
          name: order.customerName,
          phone: order.customerPhone,
          validOrdersCount: order.status === 'cancelled' ? 0 : 1,
          totalOrdersCount: 1,
          totalSpent: order.status === 'cancelled' ? 0 : order.total,
          lastOrderAt: order.createdAt,
          itemCounts
        })
      } else {
        existing.totalOrdersCount += 1
        if (order.status !== 'cancelled') {
          existing.validOrdersCount += 1
          existing.totalSpent += order.total
        }
        if (new Date(order.createdAt).getTime() > new Date(existing.lastOrderAt).getTime()) {
          existing.lastOrderAt = order.createdAt
          existing.name = order.customerName
          existing.phone = order.customerPhone
        }
        for (const item of order.items) {
          existing.itemCounts.set(item.name, (existing.itemCounts.get(item.name) || 0) + item.quantity)
        }
      }
    }

    return Array.from(map.entries())
      .map(([key, c]) => {
        let fav = '—'
        let maxQty = 0
        c.itemCounts.forEach((qty, name) => {
          if (qty > maxQty) {
            maxQty = qty
            fav = name
          }
        })
        return {
          key,
          name: c.name,
          phone: c.phone,
          validOrdersCount: c.validOrdersCount,
          totalOrdersCount: c.totalOrdersCount,
          totalSpent: c.totalSpent,
          lastOrderAt: c.lastOrderAt,
          favoriteItem: fav
        }
      })
      .sort((a, b) => b.totalSpent - a.totalSpent)
  }, [orders])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return customers
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.favoriteItem.toLowerCase().includes(q)
    )
  }, [customers, query])

  const repeatCustomers = customers.filter((c) => c.totalOrdersCount > 1).length

  return (
    <div className="space-y-5">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#1E0505]">Customers Directory</h2>
          <p className="text-xs text-gray-500">
            Unique customers, repeat buyers, lifetime spend, and top ordered dish.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer, phone, dish..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#B80507]"
          />
        </div>
      </div>

      {/* Mini Customer Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF5F5] text-[#B80507] flex items-center justify-center shrink-0">
            <Users size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Unique Customers</p>
            <p className="text-2xl font-extrabold text-[#1E0505]">{customers.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF8E1] text-[#8A5A00] flex items-center justify-center shrink-0">
            <Repeat size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Repeat Customers</p>
            <p className="text-2xl font-extrabold text-[#1E0505]">{repeatCustomers}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF5F5] text-[#B80507] flex items-center justify-center shrink-0">
            <ShoppingBag size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Top Customer Spend</p>
            <p className="text-2xl font-extrabold text-[#B80507]">
              Rs. {(customers[0]?.totalSpent || 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500 font-semibold">
            No matching customers found yet. Orders placed online or via Counter POS appear here automatically.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFDF8] border-b border-gray-200 text-gray-500 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3.5 px-5 font-bold">Customer</th>
                  <th className="py-3.5 px-4 font-bold">Phone</th>
                  <th className="py-3.5 px-4 font-bold">Orders</th>
                  <th className="py-3.5 px-4 font-bold">Favorite Dish</th>
                  <th className="py-3.5 px-4 font-bold">Total Spent</th>
                  <th className="py-3.5 px-4 font-bold">Last Order</th>
                  <th className="py-3.5 px-5 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((customer) => (
                  <tr key={customer.key} className="hover:bg-[#FFFDF8] transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#B80507] text-[#FEBC01] flex items-center justify-center font-extrabold text-xs shrink-0">
                          {customer.name.slice(0, 1).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-[#1E0505]">{customer.name}</p>
                          {customer.totalOrdersCount > 1 && (
                            <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3CC] text-[#7A0305]">
                              Repeat Buyer
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <a
                        href={`tel:${customer.phone}`}
                        className="inline-flex items-center gap-1 font-bold text-[#B80507] hover:underline"
                      >
                        <Phone size={12} /> {customer.phone}
                      </a>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-800">
                      {customer.validOrdersCount}
                      {customer.totalOrdersCount > customer.validOrdersCount && (
                        <span className="text-[10px] text-gray-400 ml-1">
                          ({customer.totalOrdersCount} total)
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-gray-700 max-w-[180px] truncate">
                      {customer.favoriteItem}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-[#B80507]">
                      Rs. {customer.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500">{formatDateShort(customer.lastOrderAt)}</td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectCustomer(customer.phone)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF5F5] hover:bg-[#B80507] text-[#B80507] hover:text-white font-bold text-[11px] transition-colors"
                      >
                        Orders <ArrowUpRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
