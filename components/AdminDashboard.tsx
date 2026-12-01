'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard,
  ShoppingBag,
  BarChart3,
  UtensilsCrossed,
  RefreshCw,
  LogOut,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  ChefHat,
  Search,
  Phone,
  MapPin,
  Trash2,
  ExternalLink,
  Database,
  Award,
  Menu,
  X
} from 'lucide-react'
import { OrderRecord, OrderStatus, RevenueAnalytics } from '@/types'
import MenuManager from './admin/MenuManager'

interface AdminDashboardProps {
  username: string
}

type AdminTab = 'overview' | 'orders' | 'analytics' | 'website'

const STATUS_BADGE: Record<OrderStatus, { label: string; cls: string }> = {
  pending: { label: 'Pending', cls: 'bg-[#FEBC01] text-[#7A0305] border-[#E5A800]' },
  preparing: { label: 'Preparing', cls: 'bg-[#FFF3CC] text-[#B80507] border-[#FEBC01]' },
  ready: { label: 'Ready / On Way', cls: 'bg-[#FFF5F5] text-[#B80507] border-[#B80507]/50' },
  delivered: { label: 'Delivered', cls: 'bg-[#B80507] text-[#FEBC01] border-[#960405]' },
  cancelled: { label: 'Cancelled', cls: 'bg-gray-100 text-gray-600 border-gray-300' }
}

function formatPktDateTime(iso: string): string {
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

export default function AdminDashboard({ username }: AdminDashboardProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [analytics, setAnalytics] = useState<RevenueAnalytics | null>(null)
  const [storageMode, setStorageMode] = useState<'postgres' | 'local-file'>('local-file')
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null)

  const fetchDashboard = useCallback(
    async (silent = false) => {
      if (!silent) setRefreshing(true)
      setErrorMsg('')
      try {
        const params = new URLSearchParams()
        if (statusFilter !== 'all') params.set('status', statusFilter)
        if (searchQuery.trim()) params.set('q', searchQuery.trim())

        const res = await fetch(`/api/admin/orders?${params.toString()}`, {
          cache: 'no-store'
        })
        if (res.status === 401) {
          router.push('/admin/login')
          return
        }
        const data = await res.json()
        if (!res.ok) {
          setErrorMsg(data.error || 'Could not load orders.')
          return
        }
        setOrders(data.orders || [])
        setAnalytics(data.analytics || null)
        if (data.storageMode) setStorageMode(data.storageMode)
      } catch {
        setErrorMsg('Failed to connect to server.')
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    [statusFilter, searchQuery, router]
  )

  useEffect(() => {
    fetchDashboard()
  }, [fetchDashboard])

  useEffect(() => {
    if (!autoRefresh) return
    const timer = setInterval(() => {
      fetchDashboard(true)
    }, 10000)
    return () => clearInterval(timer)
  }, [autoRefresh, fetchDashboard])

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setBusyOrderId(orderId)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      })
      if (res.status === 401) {
        router.push('/admin/login')
        return
      }
      if (res.ok) {
        await fetchDashboard(true)
      }
    } finally {
      setBusyOrderId(null)
    }
  }

  const handleDeleteOrder = async (orderId: string, orderNumber: string) => {
    if (!confirm(`Delete order ${orderNumber}? This cannot be undone.`)) return
    setBusyOrderId(orderId)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, { method: 'DELETE' })
      if (res.ok) {
        await fetchDashboard(true)
      }
    } finally {
      setBusyOrderId(null)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  const maxDailyRev = Math.max(1, ...(analytics?.dailySeries.map((d) => d.revenue) || [1]))
  const maxMonthlyRev = Math.max(1, ...(analytics?.monthlySeries.map((m) => m.revenue) || [1]))

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    {
      id: 'orders',
      label: 'Live Orders',
      icon: <ShoppingBag size={18} />,
      badge: analytics?.pendingOrders || undefined
    },
    { id: 'analytics', label: 'Daily & Monthly Revenue', icon: <BarChart3 size={18} /> },
    { id: 'website', label: 'Manage Website', icon: <UtensilsCrossed size={18} /> }
  ]

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab)
    setSidebarOpen(false)
  }

  const renderOrderCard = (order: OrderRecord) => {
    const badge = STATUS_BADGE[order.status]
    const isBusy = busyOrderId === order.id

    return (
      <div
        key={order.id}
        className="bg-white rounded-3xl p-5 border-2 border-[#FEBC01]/50 shadow-xs space-y-4 flex flex-col justify-between"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-base text-[#B80507]">
                  {order.orderNumber}
                </span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badge.cls}`}>
                  {badge.label}
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FFF3CC] text-[#7A0305]">
                  {order.orderType}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 mt-1">
                {formatPktDateTime(order.createdAt)} (PKT)
              </p>
            </div>

            <div className="text-right">
              <span className="text-lg font-extrabold text-[#B80507]">
                Rs. {order.total.toLocaleString()}
              </span>
              {order.hasPriceOnCallItems && (
                <span className="block text-[10px] font-semibold text-[#8A0305]">
                  + Price on call item
                </span>
              )}
            </div>
          </div>

          {/* Customer Info */}
          <div className="p-3 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/50 text-xs space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#2A0405]">{order.customerName}</span>
              <a
                href={`tel:${order.customerPhone}`}
                className="inline-flex items-center gap-1 font-bold text-[#B80507] hover:underline"
              >
                <Phone size={12} /> {order.customerPhone}
              </a>
            </div>
            <p className="text-gray-600 flex items-start gap-1.5">
              <MapPin size={13} className="text-[#B80507] shrink-0 mt-0.5" />
              <span>{order.address}</span>
            </p>
            {order.notes && (
              <p className="text-[#8A0305] bg-[#FFF3CC] px-2.5 py-1 rounded-lg mt-1 font-semibold">
                Note: {order.notes}
              </p>
            )}
          </div>

          {/* Items */}
          <div className="space-y-1.5 text-xs">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-2 border-b border-gray-100 pb-1 last:border-b-0"
              >
                <div>
                  <span className="font-semibold text-gray-900">
                    {item.quantity}x {item.name}
                    {item.variantLabel ? ` (${item.variantLabel})` : ''}
                  </span>
                  {item.instructions && (
                    <p className="text-[11px] text-gray-500 italic">
                      &ldquo;{item.instructions}&rdquo;
                    </p>
                  )}
                </div>
                <span className="font-bold text-[#B80507] shrink-0">
                  {item.lineTotal > 0 ? `Rs. ${item.lineTotal.toLocaleString()}` : 'Call'}
                </span>
              </div>
            ))}
            {order.deliveryFee > 0 && (
              <div className="flex justify-between text-[11px] text-gray-500 pt-1">
                <span>Delivery Fee</span>
                <span>Rs. {order.deliveryFee}</span>
              </div>
            )}
          </div>
        </div>

        {/* Status Action Buttons (Strictly Red & Yellow Theme) */}
        <div className="pt-3 border-t border-[#FEBC01]/30 flex flex-wrap gap-2">
          {order.status === 'pending' && (
            <button
              disabled={isBusy}
              onClick={() => handleStatusChange(order.id, 'preparing')}
              className="px-3 py-1.5 rounded-xl bg-[#FEBC01] hover:bg-[#e5a800] text-[#7A0305] text-xs font-extrabold flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
            >
              <ChefHat size={13} /> Prepare
            </button>
          )}
          {(order.status === 'pending' || order.status === 'preparing') && (
            <button
              disabled={isBusy}
              onClick={() => handleStatusChange(order.id, 'ready')}
              className="px-3 py-1.5 rounded-xl bg-[#FFF3CC] hover:bg-[#FEBC01] text-[#B80507] border border-[#FEBC01] text-xs font-extrabold flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
            >
              <Truck size={13} /> Ready / Out
            </button>
          )}
          {order.status !== 'delivered' && order.status !== 'cancelled' && (
            <button
              disabled={isBusy}
              onClick={() => handleStatusChange(order.id, 'delivered')}
              className="px-3 py-1.5 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] text-xs font-extrabold flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 size={13} /> Delivered
            </button>
          )}
          {order.status !== 'delivered' && order.status !== 'cancelled' && (
            <button
              disabled={isBusy}
              onClick={() => handleStatusChange(order.id, 'cancelled')}
              className="px-3 py-1.5 rounded-xl bg-[#FFF5F5] hover:bg-red-100 text-[#B80507] border border-[#B80507]/30 text-xs font-bold flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
            >
              <XCircle size={13} /> Cancel
            </button>
          )}
          {order.status === 'cancelled' && (
            <button
              disabled={isBusy}
              onClick={() => handleDeleteOrder(order.id, order.orderNumber)}
              className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-[#FFF5F5] text-gray-700 hover:text-[#B80507] text-xs font-bold flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
            >
              <Trash2 size={13} /> Delete
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFF6CC] text-[#2A0405] font-sans flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Professional Red & Yellow Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 bg-gradient-to-b from-[#B80507] via-[#9E0406] to-[#7A0304] text-white border-r-4 border-[#FEBC01] flex flex-col justify-between transition-transform duration-200 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6">
          {/* Brand Logo Header */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#FEBC01]/30">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-[#FEBC01] p-0.5 shadow-lg overflow-hidden shrink-0">
                <img
                  src="/logo-circle.png"
                  alt="Hot N Tasty Roll"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="font-serif italic text-lg font-bold text-[#FEBC01] leading-tight">
                  Hot N Tasty Roll
                </h1>
                <span className="text-[10px] uppercase tracking-widest font-bold text-white/80">
                  Admin Panel
                </span>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-white/10 text-[#FEBC01]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => selectTab(item.id)}
                  className={`w-full px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FEBC01] text-[#8A0305] shadow-lg scale-[1.01]'
                      : 'text-white/90 hover:bg-white/10 hover:text-[#FEBC01]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        isActive ? 'bg-[#B80507] text-[#FEBC01]' : 'bg-[#FEBC01] text-[#8A0305]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-5 space-y-3 border-t border-[#FEBC01]/30 bg-black/15">
          <div className="flex items-center justify-between text-[11px] text-white/85">
            <span className="flex items-center gap-1.5 font-semibold">
              <Database size={12} className="text-[#FEBC01]" />
              {storageMode === 'postgres' ? 'Vercel Postgres' : 'Local Dev Store'}
            </span>
            <span className="text-[#FEBC01] font-bold">@{username}</span>
          </div>

          <button
            onClick={() => setAutoRefresh((v) => !v)}
            className={`w-full px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              autoRefresh
                ? 'bg-[#FEBC01]/20 border-[#FEBC01] text-[#FEBC01]'
                : 'bg-white/10 border-white/20 text-white/80'
            }`}
          >
            {autoRefresh ? '● Live Sync Active (10s)' : 'Auto-Refresh Paused'}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-1 transition"
            >
              <span>Website</span>
              <ExternalLink size={12} />
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-[#FEBC01] hover:bg-[#e5a800] text-[#8A0305] font-extrabold text-xs flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-[#FEBC01]/60 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#FFF3CC] text-[#B80507] border border-[#FEBC01]"
            >
              <Menu size={20} />
            </button>
            <div>
              <h2 className="font-serif italic text-xl sm:text-2xl font-bold text-[#B80507] leading-none">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h2>
              <p className="text-[11px] text-gray-500 mt-1">
                Shop #9, Malir 15, Muhabbat Nagar, Karachi • 0312-8456850
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {analytics && analytics.pendingOrders > 0 && (
              <button
                onClick={() => selectTab('orders')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FEBC01] text-[#8A0305] text-xs font-extrabold shadow-xs cursor-pointer"
              >
                <Clock size={13} />
                {analytics.pendingOrders} Pending Order(s)
              </button>
            )}
            <button
              onClick={() => fetchDashboard()}
              className="px-3.5 py-2 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold text-xs flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {errorMsg && (
            <div className="p-4 rounded-2xl bg-[#FFF5F5] border border-[#B80507]/40 text-sm font-semibold text-[#B80507]">
              {errorMsg}
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-3xl p-5 border-2 border-[#FEBC01] shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                      Daily Revenue
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#FFF3CC] text-[#B80507] flex items-center justify-center">
                      <TrendingUp size={18} />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#B80507] mt-2">
                    Rs. {(analytics?.todayRevenue || 0).toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {analytics?.todayOrders || 0} order(s) today (PKT)
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-5 border-2 border-[#B80507]/40 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                      Monthly Revenue
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#B80507]/10 text-[#B80507] flex items-center justify-center">
                      <Calendar size={18} />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#2A0405] mt-2">
                    Rs. {(analytics?.monthRevenue || 0).toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {analytics?.monthOrders || 0} order(s) this month
                  </p>
                </div>

                <div className="bg-[#FFF8E1] rounded-3xl p-5 border-2 border-[#FEBC01] shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#8A0305]">
                      Active / Pending
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#FEBC01] text-[#8A0305] flex items-center justify-center">
                      <Clock size={18} />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#B80507] mt-2">
                    {analytics?.activeOrders || 0}
                  </p>
                  <p className="text-xs text-[#8A0305] mt-1 font-semibold">
                    {analytics?.pendingOrders || 0} waiting confirmation
                  </p>
                </div>

                <div className="bg-gradient-to-br from-[#960405] to-[#B80507] text-white rounded-3xl p-5 border-2 border-[#FEBC01] shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FEBC01]">
                      Total Revenue
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#FEBC01] text-[#8A0305] flex items-center justify-center">
                      <ShoppingBag size={18} />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                    Rs. {(analytics?.totalRevenue || 0).toLocaleString()}
                  </p>
                  <p className="text-xs text-[#FEBC01]/90 mt-1">
                    {analytics?.totalOrders || 0} valid ({analytics?.cancelledOrders || 0} cancelled)
                  </p>
                </div>
              </section>

              {/* Quick Actions & Mini Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-3xl p-5 border-2 border-[#FEBC01]/60 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif italic text-xl font-bold text-[#2A0405]">
                      Last 14 Days Revenue
                    </h3>
                    <button
                      onClick={() => selectTab('analytics')}
                      className="text-xs font-bold text-[#B80507] hover:underline cursor-pointer"
                    >
                      View Full Analytics →
                    </button>
                  </div>
                  {analytics && (
                    <div className="h-44 flex items-end gap-1.5 pt-4 px-2 bg-[#FFFDF8] rounded-2xl border border-[#FEBC01]/40">
                      {analytics.dailySeries.map((day) => {
                        const pct = Math.max(4, Math.round((day.revenue / maxDailyRev) * 100))
                        return (
                          <div
                            key={day.date}
                            className="flex-1 flex flex-col items-center justify-end h-full"
                            title={`${day.label}: Rs. ${day.revenue.toLocaleString()}`}
                          >
                            <div className="w-full flex items-end justify-center flex-1">
                              <div
                                style={{ height: `${day.revenue > 0 ? pct : 3}%` }}
                                className={`w-full max-w-[26px] rounded-t-lg ${
                                  day.revenue > 0
                                    ? 'bg-gradient-to-t from-[#B80507] to-[#FEBC01]'
                                    : 'bg-[#FFF3CC]'
                                }`}
                              />
                            </div>
                            <span className="text-[9px] font-bold text-gray-500 mt-1">
                              {day.label.split(' ')[0]}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-3xl p-5 border-2 border-[#FEBC01]/60 shadow-xs flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif italic text-xl font-bold text-[#2A0405]">
                      Quick Shortcuts
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Manage live kitchen orders or edit any menu price/description.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <button
                      onClick={() => selectTab('orders')}
                      className="w-full p-3.5 rounded-2xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-bold text-xs flex items-center justify-between transition cursor-pointer"
                    >
                      <span>Open Live Orders Queue</span>
                      <ShoppingBag size={16} />
                    </button>
                    <button
                      onClick={() => selectTab('website')}
                      className="w-full p-3.5 rounded-2xl bg-[#FEBC01] hover:bg-[#e5a800] text-[#8A0305] font-extrabold text-xs flex items-center justify-between transition cursor-pointer"
                    >
                      <span>Edit Products, Prices &amp; Descriptions</span>
                      <UtensilsCrossed size={16} />
                    </button>
                    <button
                      onClick={() => selectTab('analytics')}
                      className="w-full p-3.5 rounded-2xl bg-[#FFF8E1] hover:bg-[#FFF3CC] text-[#B80507] border border-[#FEBC01] font-bold text-xs flex items-center justify-between transition cursor-pointer"
                    >
                      <span>Monthly Revenue Report</span>
                      <BarChart3 size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Orders Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif italic text-xl font-bold text-[#2A0405]">
                    Recent Orders
                  </h3>
                  <button
                    onClick={() => selectTab('orders')}
                    className="text-xs font-bold text-[#B80507] hover:underline cursor-pointer"
                  >
                    See All Orders →
                  </button>
                </div>
                {orders.length === 0 ? (
                  <div className="bg-white rounded-3xl p-8 text-center text-xs text-gray-500 border border-[#FEBC01]/50">
                    No orders yet. Customer orders will show here in real time.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {orders.slice(0, 4).map(renderOrderCard)}
                  </div>
                )}
              </div>
            </>
          )}

          {/* TAB 2: LIVE ORDERS */}
          {activeTab === 'orders' && (
            <section className="space-y-4">
              <div className="bg-white rounded-3xl p-4 border-2 border-[#FEBC01]/60 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search size={15} className="absolute left-3.5 top-2.5 text-[#B80507]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search order #, name, phone..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#FEBC01] bg-[#FFFDF8] text-xs focus:outline-none focus:ring-2 focus:ring-[#B80507]"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'pending', 'preparing', 'ready', 'delivered', 'cancelled'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => setStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition cursor-pointer ${
                          statusFilter === st
                            ? 'bg-[#B80507] text-[#FEBC01] border-[#B80507]'
                            : 'bg-[#FFF8E1] text-[#8A0305] border-[#FEBC01] hover:bg-[#FEBC01]'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>

              {loading ? (
                <div className="bg-white rounded-3xl p-12 text-center text-gray-500 text-sm border border-[#FEBC01]/50">
                  Loading orders...
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center text-gray-500 text-sm border border-[#FEBC01]/50">
                  No orders found for the current filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {orders.map(renderOrderCard)}
                </div>
              )}
            </section>
          )}

          {/* TAB 3: ANALYTICS */}
          {activeTab === 'analytics' && analytics && (
            <div className="space-y-6">
              {/* Daily Revenue */}
              <div className="bg-white rounded-3xl p-6 border-2 border-[#FEBC01]/60 shadow-xs space-y-4">
                <div>
                  <h3 className="font-serif italic text-2xl font-bold text-[#2A0405]">
                    Daily Revenue (Last 14 Days)
                  </h3>
                  <p className="text-xs text-gray-500">
                    Pakistan Standard Time (PKT) • Cancelled orders excluded
                  </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  <div className="h-56 flex items-end gap-1.5 sm:gap-2 pt-4 px-2 bg-[#FFFDF8] rounded-2xl border border-[#FEBC01]/40">
                    {analytics.dailySeries.map((day) => {
                      const pct = Math.max(4, Math.round((day.revenue / maxDailyRev) * 100))
                      return (
                        <div
                          key={day.date}
                          className="flex-1 flex flex-col items-center justify-end h-full"
                          title={`${day.label}: Rs. ${day.revenue.toLocaleString()} (${day.orders} orders)`}
                        >
                          <div className="w-full flex items-end justify-center flex-1">
                            <div
                              style={{ height: `${day.revenue > 0 ? pct : 3}%` }}
                              className={`w-full max-w-[26px] rounded-t-lg ${
                                day.revenue > 0
                                  ? 'bg-gradient-to-t from-[#B80507] to-[#FEBC01]'
                                  : 'bg-[#FFF3CC]'
                              }`}
                            />
                          </div>
                          <span className="text-[9px] font-bold text-gray-500 mt-1.5">
                            {day.label.split(' ')[0]}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="max-h-56 overflow-y-auto divide-y divide-[#FEBC01]/25 border border-[#FEBC01]/50 rounded-2xl">
                    {[...analytics.dailySeries].reverse().map((day) => (
                      <div
                        key={day.date}
                        className="px-4 py-2.5 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-[#2A0405]">{day.label}</span>
                        <span className="text-gray-500">{day.orders} order(s)</span>
                        <span className="font-extrabold text-[#B80507]">
                          Rs. {day.revenue.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Monthly Revenue */}
              <div className="bg-white rounded-3xl p-6 border-2 border-[#FEBC01]/60 shadow-xs space-y-4">
                <div>
                  <h3 className="font-serif italic text-2xl font-bold text-[#2A0405]">
                    Monthly Revenue (Last 12 Months)
                  </h3>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  <div className="h-56 flex items-end gap-2 pt-4 px-3 bg-[#FFFDF8] rounded-2xl border border-[#FEBC01]/40">
                    {analytics.monthlySeries.map((m) => {
                      const pct = Math.max(4, Math.round((m.revenue / maxMonthlyRev) * 100))
                      return (
                        <div
                          key={m.month}
                          className="flex-1 flex flex-col items-center justify-end h-full"
                          title={`${m.label}: Rs. ${m.revenue.toLocaleString()} (${m.orders} orders)`}
                        >
                          <div className="w-full flex items-end justify-center flex-1">
                            <div
                              style={{ height: `${m.revenue > 0 ? pct : 3}%` }}
                              className={`w-full max-w-[30px] rounded-t-lg ${
                                m.revenue > 0
                                  ? 'bg-gradient-to-t from-[#B80507] to-[#FEBC01]'
                                  : 'bg-[#FFF3CC]'
                              }`}
                            />
                          </div>
                          <span className="text-[9px] font-bold text-gray-500 mt-1.5 truncate w-full text-center">
                            {m.label.split(' ')[0]}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="max-h-56 overflow-y-auto divide-y divide-[#FEBC01]/25 border border-[#FEBC01]/50 rounded-2xl">
                    {[...analytics.monthlySeries].reverse().map((m) => (
                      <div
                        key={m.month}
                        className="px-4 py-2.5 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-[#2A0405]">{m.label}</span>
                        <span className="text-gray-500">{m.orders} order(s)</span>
                        <span className="font-extrabold text-[#B80507]">
                          Rs. {m.revenue.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Selling Items */}
              <div className="bg-white rounded-3xl p-6 border-2 border-[#FEBC01]/60 shadow-xs space-y-4">
                <h3 className="font-serif italic text-2xl font-bold text-[#2A0405]">
                  Top Selling Items &amp; Deals
                </h3>
                {analytics.topItems.length === 0 ? (
                  <p className="text-xs text-gray-500 py-6 text-center">
                    No sales data recorded yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analytics.topItems.map((it, idx) => (
                      <div
                        key={it.name}
                        className="p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/60 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-[#B80507] text-[#FEBC01] font-bold text-xs flex items-center justify-center shrink-0">
                            <Award size={15} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-xs text-[#2A0405] truncate">
                              #{idx + 1} {it.name}
                            </h4>
                            <p className="text-[11px] text-gray-500">{it.quantity} sold</p>
                          </div>
                        </div>
                        <span className="font-extrabold text-xs text-[#B80507] shrink-0 ml-2">
                          Rs. {it.revenue.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: MANAGE WEBSITE */}
          {activeTab === 'website' && <MenuManager />}
        </main>
      </div>
    </div>
  )
}
