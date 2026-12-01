'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard,
  ShoppingBag,
  BarChart3,
  History,
  UtensilsCrossed,
  Settings,
  RefreshCw,
  LogOut,
  TrendingUp,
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
  X,
  Bell,
  Download,
  ChevronLeft,
  ChevronRight,
  Flame,
  Plus,
  ShieldCheck,
  Users,
  Store,
  Printer,
  CircleDollarSign,
  ReceiptText,
  ArrowUpRight,
  ArrowDownRight,
  SlidersHorizontal
} from 'lucide-react'
import { Item, ItemVariant, OrderRecord, OrderStatus, RevenueAnalytics } from '@/types'
import { items as defaultMenuItems } from '@/data/menuData'
import MenuManager from './admin/MenuManager'
import CounterPosView, { PosCartEntry } from './admin/CounterPosView'
import CustomersView from './admin/CustomersView'
import ReceiptModal from './admin/ReceiptModal'

interface AdminDashboardProps {
  username: string
}

type AdminTab =
  | 'dashboard'
  | 'pos'
  | 'orders'
  | 'customers'
  | 'analytics'
  | 'history'
  | 'website'
  | 'settings'

const STATUS_BADGE: Record<OrderStatus, { label: string; cls: string }> = {
  pending: { label: 'Pending', cls: 'bg-[#FEBC01] text-[#7A0305] border-[#E5A800]' },
  preparing: { label: 'Preparing', cls: 'bg-[#FFF3CC] text-[#B80507] border-[#FEBC01]' },
  ready: { label: 'Ready / Out', cls: 'bg-[#FFF5F5] text-[#B80507] border-[#B80507]/50' },
  delivered: { label: 'Delivered', cls: 'bg-[#B80507] text-[#FEBC01] border-[#960405]' },
  cancelled: { label: 'Cancelled', cls: 'bg-gray-100 text-gray-600 border-gray-300' }
}

const CATEGORY_TILES = [
  { label: 'Deals', target: 'Discounted Deals', badge: '26 Deals', img: '/menu/deal-01.png' },
  { label: 'Jumbo Rolls', target: 'Special Crispy Jumbo Roll', badge: 'Crispy', img: '/menu/shapatar-special-jumbo-roll.png' },
  { label: 'Chicken Roll', target: 'Chicken Roll', badge: '8 Rolls', img: '/menu/chicken-chatni-roll.png' },
  { label: 'Malai Roll', target: 'Chicken Malai Boti Roll', badge: 'Creamy', img: '/menu/chicken-malai-mayo-cheese-roll.png' },
  { label: 'Bar B.Q', target: 'Bar B.Q', badge: '19 Items', img: '/menu/chicken-tikka-leg.png' },
  { label: 'Karahi', target: 'Karahi', badge: 'Hot Wok', img: '/menu/chicken-karahi.jpg' }
]

const ADMIN_GUIDE_TIPS = [
  {
    title: 'Counter POS Mode',
    body: 'Multi-select items, choose Cash/EasyPaisa/JazzCash/Card & bill walk-ins fast.'
  },
  {
    title: '80mm Thermal Print',
    body: 'Tap Receipt on any order to preview and print a clean kitchen & customer bill.'
  },
  {
    title: 'Live Menu Editor',
    body: 'Update prices, toggle delivery fees, or add deals instantly on your site.'
  }
]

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

function calcPercentDelta(current: number, previous: number): { label: string; positive: boolean } {
  if (previous <= 0 && current <= 0) return { label: 'No change vs yesterday', positive: true }
  if (previous <= 0 && current > 0) return { label: '+100% vs yesterday', positive: true }
  const diffPct = Math.round(((current - previous) / previous) * 100)
  return {
    label: `${diffPct >= 0 ? '+' : ''}${diffPct}% from yesterday`,
    positive: diffPct >= 0
  }
}

export default function AdminDashboard({ username }: AdminDashboardProps) {
  const router = useRouter()
  const searchInputRef = useRef<HTMLInputElement>(null)

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [headerFilterOpen, setHeaderFilterOpen] = useState(false)
  const [tipIdx, setTipIdx] = useState(0)
  const [websiteCategory, setWebsiteCategory] = useState<string | undefined>(undefined)

  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [analytics, setAnalytics] = useState<RevenueAnalytics | null>(null)
  const [storageMode, setStorageMode] = useState<'postgres' | 'local-file'>('local-file')
  const [liveCatalogItems, setLiveCatalogItems] = useState<Item[]>(defaultMenuItems)
  const [liveDeliveryFee, setLiveDeliveryFee] = useState<number>(150)

  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [chartMode, setChartMode] = useState<'daily' | 'monthly'>('daily')
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null)

  // PosyMart POS & Receipt modal state
  const [posCart, setPosCart] = useState<PosCartEntry[]>([])
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null)

  // Keyboard shortcut Ctrl+K / Cmd+K for top search bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const fetchDashboard = useCallback(
    async (silent = false) => {
      if (!silent) setRefreshing(true)
      setErrorMsg('')
      try {
        const params = new URLSearchParams()
        if (statusFilter !== 'all') params.set('status', statusFilter)
        if (searchQuery.trim()) params.set('q', searchQuery.trim())

        const [ordersRes, menuRes] = await Promise.all([
          fetch(`/api/admin/orders?${params.toString()}`, { cache: 'no-store' }),
          silent ? Promise.resolve(null) : fetch('/api/admin/menu', { cache: 'no-store' })
        ])

        if (ordersRes.status === 401) {
          router.push('/admin/login')
          return
        }

        const data = await ordersRes.json()
        if (!ordersRes.ok) {
          setErrorMsg(data.error || 'Could not load orders.')
          return
        }
        setOrders(data.orders || [])
        setAnalytics(data.analytics || null)
        if (data.storageMode) setStorageMode(data.storageMode)

        if (menuRes && menuRes.ok) {
          const menuData = await menuRes.json()
          if (Array.isArray(menuData.items)) setLiveCatalogItems(menuData.items)
          if (typeof menuData.deliveryFee === 'number') setLiveDeliveryFee(menuData.deliveryFee)
        }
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

  const handleExportCsv = () => {
    const escapeCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`
    const header = [
      'Order Number',
      'Date (PKT)',
      'Customer',
      'Phone',
      'Type',
      'Address',
      'Status',
      'Total (PKR)',
      'Items'
    ]
    const rows = orders.map((o) => [
      o.orderNumber,
      formatPktDateTime(o.createdAt),
      o.customerName,
      o.customerPhone,
      o.orderType,
      o.address,
      o.status,
      o.total,
      o.items.map((i) => `${i.quantity}x ${i.name}${i.variantLabel ? ` (${i.variantLabel})` : ''}`).join('; ')
    ])
    const csv = [header, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `hot-n-tasty-orders-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Counter POS Cart Handlers
  const handlePosAddItem = (item: Item, variant?: ItemVariant) => {
    const key = `${item.id}::${variant?.label || 'default'}`
    setPosCart((prev) => {
      const idx = prev.findIndex((e) => e.key === key)
      if (idx >= 0) {
        return prev.map((e, i) => (i === idx ? { ...e, quantity: e.quantity + 1 } : e))
      }
      return [...prev, { key, item, selectedVariant: variant, quantity: 1 }]
    })
  }

  const handlePosUpdateQty = (key: string, delta: number) => {
    setPosCart((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    )
  }

  const handlePosRemoveItem = (key: string) => {
    setPosCart((prev) => prev.filter((e) => e.key !== key))
  }

  const posCartCount = useMemo(
    () => posCart.reduce((sum, entry) => sum + entry.quantity, 0),
    [posCart]
  )

  // Derived order & KPI analytics
  const activeQueueOrders = useMemo(
    () => orders.filter((o) => o.status === 'pending' || o.status === 'preparing' || o.status === 'ready'),
    [orders]
  )

  const pendingOrdersList = useMemo(
    () => orders.filter((o) => o.status === 'pending'),
    [orders]
  )

  const historyOrders = useMemo(
    () => orders.filter((o) => o.status === 'delivered' || o.status === 'cancelled'),
    [orders]
  )

  const popularShowcase = useMemo(
    () => liveCatalogItems.filter((i) => i.isPopular && !i.hidden).slice(0, 3),
    [liveCatalogItems]
  )

  const customerMetrics = useMemo(() => {
    const counts = new Map<string, number>()
    for (const o of orders) {
      const digits = o.customerPhone.replace(/[^0-9]/g, '')
      const key = digits.length >= 7 ? digits : o.customerName.trim().toLowerCase()
      counts.set(key, (counts.get(key) || 0) + 1)
    }
    let repeat = 0
    counts.forEach((c) => {
      if (c > 1) repeat += 1
    })
    return { unique: counts.size, repeat }
  }, [orders])

  const kpiComparisons = useMemo(() => {
    const series = analytics?.dailySeries || []
    const todayPoint = series[series.length - 1]
    const yesterdayPoint = series[series.length - 2]

    const salesDelta = calcPercentDelta(todayPoint?.revenue || 0, yesterdayPoint?.revenue || 0)
    const ordersDelta = calcPercentDelta(todayPoint?.orders || 0, yesterdayPoint?.orders || 0)

    const totalOrdersCount = analytics?.totalOrders || 0
    const avgOrderValue =
      totalOrdersCount > 0 ? Math.round((analytics?.totalRevenue || 0) / totalOrdersCount) : 0

    const todayAvg =
      todayPoint && todayPoint.orders > 0 ? Math.round(todayPoint.revenue / todayPoint.orders) : 0
    const yestAvg =
      yesterdayPoint && yesterdayPoint.orders > 0
        ? Math.round(yesterdayPoint.revenue / yesterdayPoint.orders)
        : 0
    const avgDelta = calcPercentDelta(todayAvg, yestAvg)

    return { salesDelta, ordersDelta, avgOrderValue, avgDelta }
  }, [analytics])

  const deliveryCompletionPct = useMemo(() => {
    if (!analytics) return 100
    const allCount = analytics.totalOrders + analytics.cancelledOrders
    if (allCount === 0) return 100
    const delivered = orders.filter((o) => o.status === 'delivered').length
    if (delivered === 0 && analytics.activeOrders > 0) {
      return Math.round((analytics.activeOrders / allCount) * 100)
    }
    return Math.round(((delivered || analytics.totalOrders) / allCount) * 100)
  }, [analytics, orders])

  const maxDailyRev = Math.max(1, ...(analytics?.dailySeries.map((d) => d.revenue) || [1]))
  const maxMonthlyRev = Math.max(1, ...(analytics?.monthlySeries.map((m) => m.revenue) || [1]))

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
    {
      id: 'pos',
      label: 'Counter POS',
      icon: <Store size={17} />,
      badge: posCartCount || undefined
    },
    {
      id: 'orders',
      label: 'Food Order',
      icon: <ShoppingBag size={17} />,
      badge: analytics?.activeOrders || undefined
    },
    { id: 'customers', label: 'Customers', icon: <Users size={17} /> },
    { id: 'analytics', label: 'Revenue & Bills', icon: <BarChart3 size={17} /> },
    { id: 'history', label: 'Order History', icon: <History size={17} /> },
    { id: 'website', label: 'Manage Website', icon: <UtensilsCrossed size={17} /> },
    { id: 'settings', label: 'Setting', icon: <Settings size={17} /> }
  ]

  const selectTab = (tab: AdminTab, category?: string) => {
    if (category) setWebsiteCategory(category)
    setActiveTab(tab)
    setSidebarOpen(false)
    setNotifOpen(false)
  }

  const handleToggleSidebar = () => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setSidebarCollapsed((prev) => !prev)
    } else {
      setSidebarOpen((prev) => !prev)
    }
  }

  const renderOrderCard = (order: OrderRecord) => {
    const badge = STATUS_BADGE[order.status]
    const isBusy = busyOrderId === order.id

    return (
      <div
        key={order.id}
        className="bg-white rounded-3xl p-5 border border-gray-200/80 hover:border-[#FEBC01] shadow-sm space-y-4 flex flex-col justify-between transition-colors"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-base text-[#B80507]">{order.orderNumber}</span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badge.cls}`}>
                  {badge.label}
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FFF3CC] text-[#7A0305]">
                  {order.orderType}
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                  {order.paymentMethod}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 mt-1">{formatPktDateTime(order.createdAt)} (PKT)</p>
            </div>

            <div className="text-right">
              <span className="text-lg font-extrabold text-[#B80507]">
                Rs. {order.total.toLocaleString()}
              </span>
              {order.hasPriceOnCallItems && (
                <span className="block text-[10px] font-semibold text-[#8A0305]">
                  + Price on call
                </span>
              )}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/40 text-xs space-y-1">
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
              <p className="text-[#8A0305] font-medium pt-0.5">Note: &ldquo;{order.notes}&rdquo;</p>
            )}
          </div>

          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
            {order.items.map((item, idx) => (
              <div key={`${item.itemId}-${idx}`} className="flex items-start justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-[#B80507]">{item.quantity}x</span>{' '}
                  <span className="font-semibold text-gray-800">{item.name}</span>
                  {item.variantLabel && (
                    <span className="text-gray-500 text-[11px]"> ({item.variantLabel})</span>
                  )}
                  {item.instructions && (
                    <p className="text-[11px] text-gray-500 pl-4">&bull; {item.instructions}</p>
                  )}
                </div>
                <span className="font-bold text-gray-800 shrink-0">
                  {item.lineTotal === 0 ? 'Call' : `Rs. ${item.lineTotal.toLocaleString()}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {order.status !== 'preparing' && order.status !== 'delivered' && order.status !== 'cancelled' && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleStatusChange(order.id, 'preparing')}
                className="px-3 py-1.5 rounded-xl bg-[#FFF3CC] text-[#7A0305] hover:bg-[#FEBC01] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-50 transition-colors"
              >
                <ChefHat size={13} /> Prepare
              </button>
            )}
            {order.status !== 'ready' && order.status !== 'delivered' && order.status !== 'cancelled' && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleStatusChange(order.id, 'ready')}
                className="px-3 py-1.5 rounded-xl bg-[#FFF5F5] text-[#B80507] hover:bg-[#FFE4E4] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-50 transition-colors"
              >
                <Truck size={13} /> Ready
              </button>
            )}
            {order.status !== 'delivered' && order.status !== 'cancelled' && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleStatusChange(order.id, 'delivered')}
                className="px-3 py-1.5 rounded-xl bg-[#B80507] text-[#FEBC01] hover:bg-[#960405] text-xs font-extrabold inline-flex items-center gap-1 disabled:opacity-50 transition-colors"
              >
                <CheckCircle2 size={13} /> Deliver
              </button>
            )}
            {order.status !== 'cancelled' && order.status !== 'delivered' && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleStatusChange(order.id, 'cancelled')}
                className="px-2.5 py-1.5 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs font-bold inline-flex items-center gap-1 disabled:opacity-50"
              >
                <XCircle size={13} /> Cancel
              </button>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setReceiptOrder(order)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-gray-200 hover:border-[#B80507] text-gray-700 hover:text-[#B80507] text-xs font-bold transition-colors"
              title="Preview & print 80mm thermal receipt"
            >
              <Printer size={13} /> Receipt
            </button>

            <button
              type="button"
              disabled={isBusy}
              onClick={() => handleDeleteOrder(order.id, order.orderNumber)}
              className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-40"
              title="Delete order record"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#1E0505] flex relative">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Crimson Brand Sidebar (PosyMart-Inspired) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-gradient-to-b from-[#B80507] via-[#9F0406] to-[#7B0204] text-white flex flex-col justify-between transition-all duration-200 shadow-xl lg:shadow-none shrink-0 ${
          sidebarCollapsed ? 'lg:w-[78px]' : 'lg:w-64'
        } w-64 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className={`p-4 space-y-5 overflow-y-auto no-scrollbar ${sidebarCollapsed ? 'lg:px-2.5' : ''}`}>
          {/* Brand Logo Header */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-white p-1 flex items-center justify-center shrink-0 shadow-sm">
                <img src="/logo.png" alt="Hot N Tasty Roll" className="w-full h-full object-contain" />
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="font-extrabold text-sm leading-tight text-white truncate">
                    Hot N Tasty
                  </p>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#FEBC01]">
                    POS &amp; Admin
                  </span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-xl bg-white/10 text-white hover:bg-white/20"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  title={sidebarCollapsed ? item.label : undefined}
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2.5 rounded-2xl text-xs font-bold transition-all ${
                    sidebarCollapsed ? 'lg:justify-center lg:px-0 px-3.5 py-3' : 'px-3.5 py-2.5'
                  } ${
                    isActive
                      ? 'bg-white text-[#B80507] shadow-md font-extrabold'
                      : 'text-white/85 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className={isActive ? 'text-[#B80507]' : 'text-[#FEBC01]'}>{item.icon}</span>
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </span>
                  {!sidebarCollapsed && item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-[#B80507] text-[#FEBC01]' : 'bg-[#FEBC01] text-[#7A0305]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Bottom Interactive Guide Card + Profile & Sign Out */}
        <div className={`p-4 space-y-3 border-t border-white/15 ${sidebarCollapsed ? 'lg:px-2.5' : ''}`}>
          {!sidebarCollapsed && (
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 space-y-2.5 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FEBC01]">
                  {ADMIN_GUIDE_TIPS[tipIdx].title}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setTipIdx((i) => (i - 1 + ADMIN_GUIDE_TIPS.length) % ADMIN_GUIDE_TIPS.length)
                    }
                    className="w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
                    aria-label="Previous quick tip"
                  >
                    <ChevronLeft size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipIdx((i) => (i + 1) % ADMIN_GUIDE_TIPS.length)}
                    className="w-5 h-5 rounded-full bg-[#FEBC01] hover:bg-[#FFD13B] text-[#7A0305] flex items-center justify-center"
                    aria-label="Next quick tip"
                  >
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-white/90 leading-snug min-h-[32px]">
                {ADMIN_GUIDE_TIPS[tipIdx].body}
              </p>
              <Link
                href="/"
                target="_blank"
                className="w-full py-2 rounded-xl bg-[#FEBC01] hover:bg-[#FFD13B] text-[#7A0305] font-extrabold text-[11px] flex items-center justify-center gap-1 transition-colors"
              >
                Open Website <ExternalLink size={12} />
              </Link>
            </div>
          )}

          <div
            className={`flex items-center ${
              sidebarCollapsed ? 'lg:justify-center' : 'justify-between gap-2'
            } px-1 pt-1`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#FEBC01] text-[#7A0305] font-black text-xs flex items-center justify-center shrink-0">
                {username.slice(0, 1).toUpperCase()}
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-white truncate">{username}</p>
                  <p className="text-[10px] text-white/70 truncate">Branch Admin</p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* PosyMart Signature Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200/80 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* Left: Hamburger Toggle + Welcome Back Greeting */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleToggleSidebar}
              className="w-10 h-10 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF5F5] border border-gray-200 text-gray-700 hover:text-[#B80507] flex items-center justify-center shrink-0 transition-colors"
              aria-label="Toggle navigation sidebar"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-[#1E0505] truncate leading-tight">
                Welcome back, {username}!
              </h1>
              <p className="text-[11px] text-gray-500 hidden sm:block truncate">
                Here&apos;s what&apos;s happening at Hot N Tasty Roll today.
              </p>
            </div>
          </div>

          {/* Center/Right: Global Search Bar + Foodislice Filter Trigger */}
          <div className="hidden md:flex flex-1 max-w-lg mx-2 items-center gap-2 relative">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  if (activeTab === 'pos' || activeTab === 'website') return
                }}
                placeholder="Search orders, customer, phone..."
                className="w-full pl-9 pr-14 py-2 rounded-xl bg-[#F8FAFC] border border-gray-200 text-xs font-medium text-[#1E0505] placeholder:text-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#B80507]"
              />
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-white border border-gray-200 text-[10px] font-bold text-gray-400 select-none">
                ⌘K
              </span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setHeaderFilterOpen((f) => !f)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                  statusFilter !== 'all' || headerFilterOpen
                    ? 'bg-[#B80507] text-[#FEBC01] shadow-sm'
                    : 'bg-[#FFF5F5] text-[#B80507] border border-[#B80507]/20 hover:bg-[#FFE6E6]'
                }`}
              >
                <SlidersHorizontal size={13} />
                Filter
              </button>

              {headerFilterOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-200 p-2 z-50 space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 px-2 py-1">
                    Order Status Filter
                  </p>
                  {(['all', 'pending', 'preparing', 'ready', 'delivered', 'cancelled'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setStatusFilter(st)
                          setHeaderFilterOpen(false)
                          selectTab('orders')
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors ${
                          statusFilter === st
                            ? 'bg-[#B80507] text-[#FEBC01]'
                            : 'text-gray-700 hover:bg-[#FFF5F5]'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Far Right: Bell, POS Cart Badge, Refresh, Admin Chip */}
          <div className="flex items-center gap-2 shrink-0 relative">
            <button
              type="button"
              onClick={() => fetchDashboard(false)}
              className="p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF5F5] border border-gray-200 text-gray-600 hover:text-[#B80507] transition-colors"
              title="Refresh live data"
            >
              <RefreshCw size={16} className={refreshing ? 'animate-spin text-[#B80507]' : ''} />
            </button>

            {/* Notification Bell with Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF5F5] border border-gray-200 text-gray-700 hover:text-[#B80507] transition-colors"
                aria-label="Pending order notifications"
              >
                <Bell size={16} />
                {(analytics?.pendingOrders || 0) > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B80507] text-[#FEBC01] text-[10px] font-black flex items-center justify-center shadow-sm">
                    {analytics?.pendingOrders}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-200 p-3 z-50 space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-extrabold text-[#1E0505]">Pending Alerts</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3CC] text-[#7A0305]">
                      {pendingOrdersList.length} pending
                    </span>
                  </div>
                  {pendingOrdersList.length === 0 ? (
                    <p className="text-xs text-gray-500 py-4 text-center">
                      All caught up! No pending kitchen orders.
                    </p>
                  ) : (
                    <div className="space-y-1.5 max-h-60 overflow-y-auto">
                      {pendingOrdersList.slice(0, 5).map((po) => (
                        <button
                          key={po.id}
                          type="button"
                          onClick={() => {
                            setStatusFilter('pending')
                            selectTab('orders')
                          }}
                          className="w-full text-left p-2.5 rounded-xl bg-[#FFFDF8] hover:bg-[#FFF3CC]/50 border border-gray-100 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#B80507] truncate">
                              {po.orderNumber}
                            </p>
                            <p className="text-[11px] text-gray-600 truncate">{po.customerName}</p>
                          </div>
                          <span className="text-xs font-extrabold text-[#1E0505] shrink-0">
                            Rs. {po.total}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* POS Quick Cart Button */}
            <button
              type="button"
              onClick={() => selectTab('pos')}
              className={`relative p-2.5 rounded-xl border transition-colors ${
                activeTab === 'pos'
                  ? 'bg-[#B80507] border-[#B80507] text-white'
                  : 'bg-[#FFF8E1] border-[#FEBC01]/60 text-[#7A0305] hover:bg-[#FEBC01]'
              }`}
              title="Open Counter POS"
            >
              <ShoppingBag size={16} />
              {posCartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B80507] text-[#FEBC01] text-[10px] font-black flex items-center justify-center border border-white">
                  {posCartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Workspace Body + Optional Live Queue Right Sidebar on Dashboard */}
        <div className="flex-1 flex">
          <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-6">
            {/* Mobile search input */}
            <div className="relative md:hidden">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders, customer, phone..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-medium"
              />
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
                {errorMsg}
              </div>
            )}

            {/* DASHBOARD HOME TAB */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* PosyMart Top Row: 4 Crisp White KPI Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {/* Total Sales */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-sm space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-full bg-[#FFF5F5] border border-[#B80507]/15 text-[#B80507] flex items-center justify-center">
                        <CircleDollarSign size={19} />
                      </div>
                      <button
                        type="button"
                        onClick={() => selectTab('analytics')}
                        className="text-xs font-bold text-gray-400 hover:text-[#B80507]"
                      >
                        Details &rarr;
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Total Sales</p>
                      <p className="text-2xl font-black text-[#1E0505] mt-0.5">
                        Rs. {(analytics?.totalRevenue || 0).toLocaleString()}
                      </p>
                    </div>
                    <p
                      className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                        kpiComparisons.salesDelta.positive ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {kpiComparisons.salesDelta.positive ? (
                        <ArrowUpRight size={13} />
                      ) : (
                        <ArrowDownRight size={13} />
                      )}
                      {kpiComparisons.salesDelta.label}
                    </p>
                  </div>

                  {/* Orders */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-sm space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-full bg-[#FFF8E1] border border-[#FEBC01]/40 text-[#8A5A00] flex items-center justify-center">
                        <ShoppingBag size={18} />
                      </div>
                      <button
                        type="button"
                        onClick={() => selectTab('orders')}
                        className="text-xs font-bold text-gray-400 hover:text-[#B80507]"
                      >
                        Queue &rarr;
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Orders</p>
                      <p className="text-2xl font-black text-[#1E0505] mt-0.5">
                        {analytics?.totalOrders || 0}
                      </p>
                    </div>
                    <p
                      className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                        kpiComparisons.ordersDelta.positive ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {kpiComparisons.ordersDelta.positive ? (
                        <ArrowUpRight size={13} />
                      ) : (
                        <ArrowDownRight size={13} />
                      )}
                      {kpiComparisons.ordersDelta.label}
                    </p>
                  </div>

                  {/* Customers */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-sm space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-full bg-[#FFF5F5] border border-[#B80507]/15 text-[#B80507] flex items-center justify-center">
                        <Users size={18} />
                      </div>
                      <button
                        type="button"
                        onClick={() => selectTab('customers')}
                        className="text-xs font-bold text-gray-400 hover:text-[#B80507]"
                      >
                        Directory &rarr;
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Customers</p>
                      <p className="text-2xl font-black text-[#1E0505] mt-0.5">
                        {customerMetrics.unique}
                      </p>
                    </div>
                    <p className="text-[11px] font-bold text-emerald-600 inline-flex items-center gap-1">
                      <ArrowUpRight size={13} />
                      {customerMetrics.repeat} repeat buyer{customerMetrics.repeat === 1 ? '' : 's'}
                    </p>
                  </div>

                  {/* Avg. Order Value */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-sm space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-full bg-[#FFF8E1] border border-[#FEBC01]/40 text-[#8A5A00] flex items-center justify-center">
                        <ReceiptText size={18} />
                      </div>
                      <button
                        type="button"
                        onClick={() => selectTab('pos')}
                        className="text-xs font-bold text-gray-400 hover:text-[#B80507]"
                      >
                        POS &rarr;
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Avg. Order Value</p>
                      <p className="text-2xl font-black text-[#1E0505] mt-0.5">
                        Rs. {kpiComparisons.avgOrderValue.toLocaleString()}
                      </p>
                    </div>
                    <p
                      className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                        kpiComparisons.avgDelta.positive ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {kpiComparisons.avgDelta.positive ? (
                        <ArrowUpRight size={13} />
                      ) : (
                        <ArrowDownRight size={13} />
                      )}
                      {kpiComparisons.avgDelta.label}
                    </p>
                  </div>
                </div>

                {/* Golden Yellow Hero Banner + Counter POS Shortcut */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FEBC01] via-[#FFD13B] to-[#FEBC01] p-6 sm:p-7 shadow-sm border border-[#E5A800]">
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-lg">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#B80507] text-[#FEBC01] text-[10px] font-extrabold uppercase tracking-wider">
                        <TrendingUp size={12} /> Today&apos;s Live Kitchen Summary
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-[#1E0505] tracking-tight">
                        Rs. {(analytics?.todayRevenue || 0).toLocaleString()} Today
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-[#540406]">
                        {analytics?.todayOrders || 0} orders today &bull; {analytics?.activeOrders || 0}{' '}
                        active in kitchen &bull; {liveCatalogItems.filter((i) => !i.hidden).length} live menu
                        items
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => selectTab('pos')}
                        className="px-4 py-2.5 rounded-2xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-extrabold text-xs shadow-sm transition-colors inline-flex items-center gap-1.5"
                      >
                        <Store size={14} /> Open Counter POS
                      </button>
                      <button
                        type="button"
                        onClick={() => selectTab('website')}
                        className="px-4 py-2.5 rounded-2xl bg-white hover:bg-[#FFF5F5] text-[#B80507] font-extrabold text-xs shadow-sm transition-colors inline-flex items-center gap-1.5"
                      >
                        <Plus size={14} /> Add Menu Item
                      </button>
                    </div>
                  </div>
                </div>

                {/* Analytics Chart + Performance Gauge */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-sm space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div>
                        <h3 className="text-base font-extrabold text-[#1E0505]">Sales Overview</h3>
                        <p className="text-xs text-gray-500">
                          PKT daily &amp; monthly revenue (excluding cancelled orders)
                        </p>
                      </div>
                      <div className="inline-flex rounded-xl bg-[#F4F5F7] p-1">
                        <button
                          type="button"
                          onClick={() => setChartMode('daily')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            chartMode === 'daily'
                              ? 'bg-[#B80507] text-white shadow-sm'
                              : 'text-gray-600'
                          }`}
                        >
                          14 Days
                        </button>
                        <button
                          type="button"
                          onClick={() => setChartMode('monthly')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            chartMode === 'monthly'
                              ? 'bg-[#B80507] text-white shadow-sm'
                              : 'text-gray-600'
                          }`}
                        >
                          12 Months
                        </button>
                      </div>
                    </div>

                    {chartMode === 'daily' ? (
                      <div className="grid grid-cols-7 sm:grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 items-end h-44 pt-4">
                        {(analytics?.dailySeries || []).map((d, i) => {
                          const pct = Math.max(8, Math.round((d.revenue / maxDailyRev) * 100))
                          const barColor = i % 2 === 0 ? 'bg-[#B80507]' : 'bg-[#FEBC01]'
                          return (
                            <div
                              key={d.date}
                              className="flex flex-col items-center justify-end h-full gap-1.5 group"
                              title={`${d.label}: Rs. ${d.revenue.toLocaleString()} (${d.orders} orders)`}
                            >
                              <span className="text-[9px] font-bold text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                {d.revenue > 0 ? `${Math.round(d.revenue / 1000)}k` : '0'}
                              </span>
                              <div className="w-full max-w-[18px] flex-1 flex items-end bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={`w-full rounded-full transition-all duration-300 ${barColor}`}
                                  style={{ height: `${pct}%` }}
                                />
                              </div>
                              <span className="text-[9px] font-semibold text-gray-500 truncate w-full text-center">
                                {d.label.split(' ')[0]}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-end h-44 pt-4">
                        {(analytics?.monthlySeries || []).map((m, i) => {
                          const pct = Math.max(8, Math.round((m.revenue / maxMonthlyRev) * 100))
                          const barColor = i % 2 === 0 ? 'bg-[#FEBC01]' : 'bg-[#B80507]'
                          return (
                            <div
                              key={m.month}
                              className="flex flex-col items-center justify-end h-full gap-1.5 group"
                              title={`${m.label}: Rs. ${m.revenue.toLocaleString()} (${m.orders} orders)`}
                            >
                              <span className="text-[9px] font-bold text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                {m.revenue > 0 ? `${Math.round(m.revenue / 1000)}k` : '0'}
                              </span>
                              <div className="w-full max-w-[20px] flex-1 flex items-end bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={`w-full rounded-full transition-all duration-300 ${barColor}`}
                                  style={{ height: `${pct}%` }}
                                />
                              </div>
                              <span className="text-[9px] font-semibold text-gray-500 truncate w-full text-center">
                                {m.label.split(' ')[0]}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {/* Performance Ring Card */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-base font-extrabold text-[#1E0505]">Kitchen Health</h3>
                      <p className="text-xs text-gray-500">Order fulfillment rate</p>
                    </div>

                    <div className="flex flex-col items-center justify-center py-2">
                      <div className="relative w-32 h-32 rounded-full flex items-center justify-center bg-[#FFF8E1] border-[10px] border-[#FEBC01]">
                        <div className="text-center">
                          <span className="text-2xl font-black text-[#B80507]">
                            {deliveryCompletionPct}%
                          </span>
                          <span className="block text-[10px] font-bold text-gray-500">Success Rate</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="p-2.5 rounded-2xl bg-[#FFFDF8] border border-gray-100">
                        <p className="text-[10px] text-gray-500 font-semibold">Pending</p>
                        <p className="text-base font-extrabold text-[#B80507]">
                          {analytics?.pendingOrders || 0}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-2xl bg-[#FFFDF8] border border-gray-100">
                        <p className="text-[10px] text-gray-500 font-semibold">Month Sales</p>
                        <p className="text-base font-extrabold text-[#1E0505]">
                          Rs. {(analytics?.monthRevenue || 0).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Category Quick-Filter Grid */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#1E0505]">Quick Menu Categories</h3>
                    <button
                      type="button"
                      onClick={() => selectTab('website')}
                      className="text-xs font-bold text-[#B80507] hover:underline inline-flex items-center gap-0.5"
                    >
                      Manage all <ChevronRight size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {CATEGORY_TILES.map((cat) => (
                      <button
                        key={cat.label}
                        type="button"
                        onClick={() => selectTab('website', cat.target)}
                        className="bg-white hover:bg-[#FFFDF8] border border-gray-200/80 hover:border-[#FEBC01] rounded-2xl p-3 text-center transition-all shadow-sm group"
                      >
                        <div className="w-12 h-12 rounded-2xl overflow-hidden mx-auto mb-2 border border-gray-100">
                          <img
                            src={cat.img}
                            alt={cat.label}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <p className="text-xs font-extrabold text-[#1E0505] truncate">{cat.label}</p>
                        <p className="text-[10px] font-semibold text-[#B80507]">{cat.badge}</p>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Popular Dishes Showcase (Quick-Add to POS or Edit on Website) */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#1E0505]">Popular Dishes</h3>
                    <button
                      type="button"
                      onClick={() => selectTab('pos')}
                      className="text-xs font-bold text-[#B80507] hover:underline inline-flex items-center gap-0.5"
                    >
                      Sell in Counter POS <ChevronRight size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {popularShowcase.map((dish) => {
                      const defaultVariant =
                        dish.variants && dish.variants.length > 0 ? dish.variants[0] : undefined
                      return (
                        <div
                          key={dish.id}
                          className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-sm space-y-3 hover:border-[#FEBC01] transition-colors"
                        >
                          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100">
                            <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#B80507] text-[#FEBC01] text-[10px] font-extrabold">
                              Popular
                            </span>
                          </div>
                          <div>
                            <p className="font-extrabold text-sm text-[#1E0505] truncate">{dish.name}</p>
                            <p className="text-[11px] text-gray-500 truncate">{dish.category}</p>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1">
                            <span className="font-black text-base text-[#B80507]">
                              {dish.priceFormatted}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => selectTab('website', dish.category)}
                                className="px-2.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-[11px] transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  handlePosAddItem(dish, defaultVariant)
                                  selectTab('pos')
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] font-extrabold text-[11px] inline-flex items-center gap-1 transition-colors"
                              >
                                <Plus size={12} /> POS
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </section>
              </div>
            )}

            {/* COUNTER POS TAB */}
            {activeTab === 'pos' && (
              <CounterPosView
                catalogItems={liveCatalogItems}
                recentOrders={orders}
                deliveryFee={liveDeliveryFee}
                cart={posCart}
                onAddItem={handlePosAddItem}
                onUpdateQty={handlePosUpdateQty}
                onRemoveItem={handlePosRemoveItem}
                onClearCart={() => setPosCart([])}
                onOrderCreated={async (created) => {
                  await fetchDashboard(true)
                  setReceiptOrder(created)
                }}
              />
            )}

            {/* FOOD ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#1E0505]">Food Orders &amp; Kitchen</h2>
                    <p className="text-xs text-gray-500">
                      Accept, prepare, dispatch, print 80mm receipt, or deliver live orders.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectTab('pos')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B80507] text-[#FEBC01] hover:bg-[#960405] font-extrabold text-xs shadow-sm"
                    >
                      <Plus size={14} /> New Walk-In / Phone Order
                    </button>
                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-[#B80507] hover:bg-[#FFF5F5] font-bold text-xs shadow-sm"
                    >
                      <Download size={14} /> Export CSV
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {(['all', 'pending', 'preparing', 'ready', 'delivered', 'cancelled'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-4 py-2 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-all ${
                          statusFilter === st
                            ? 'bg-[#B80507] text-[#FEBC01] shadow-sm'
                            : 'bg-white text-gray-700 border border-gray-200 hover:border-[#FEBC01]'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>

                {loading ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 text-sm text-gray-500 font-semibold">
                    Loading live kitchen orders...
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 space-y-2">
                    <Clock size={36} className="mx-auto text-[#B80507]/35" />
                    <h3 className="font-bold text-base text-[#1E0505]">No matching orders found</h3>
                    <p className="text-xs text-gray-500">
                      Customer checkout orders or Counter POS orders will appear here in real time.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {orders.map(renderOrderCard)}
                  </div>
                )}
              </div>
            )}

            {/* CUSTOMERS DIRECTORY TAB */}
            {activeTab === 'customers' && (
              <CustomersView
                orders={orders}
                onInspectCustomer={(term) => {
                  setSearchQuery(term)
                  setStatusFilter('all')
                  selectTab('orders')
                }}
              />
            )}

            {/* REVENUE & BILLS TAB */}
            {activeTab === 'analytics' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#1E0505]">Revenue &amp; Bills</h2>
                    <p className="text-xs text-gray-500">
                      Complete PKT sales reports, top-selling menu items, and CSV exports.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B80507] text-[#FEBC01] hover:bg-[#960405] font-extrabold text-xs shadow-sm"
                  >
                    <Download size={14} /> Download Orders CSV
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-[#FEBC01] to-[#FFD24A] rounded-3xl p-5 border border-[#E5A800]">
                    <p className="text-xs font-bold text-[#7A0305]">Today&apos;s Revenue</p>
                    <p className="text-3xl font-black text-[#1E0505] mt-1">
                      Rs. {(analytics?.todayRevenue || 0).toLocaleString()}
                    </p>
                    <p className="text-xs font-semibold text-[#7A0305] mt-1">
                      {analytics?.todayOrders || 0} orders today
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-gray-200/80 shadow-sm">
                    <p className="text-xs font-bold text-gray-500">This Month Revenue</p>
                    <p className="text-3xl font-black text-[#B80507] mt-1">
                      Rs. {(analytics?.monthRevenue || 0).toLocaleString()}
                    </p>
                    <p className="text-xs font-semibold text-gray-500 mt-1">
                      {analytics?.monthOrders || 0} orders this month
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-gray-200/80 shadow-sm">
                    <p className="text-xs font-bold text-gray-500">All-Time Total</p>
                    <p className="text-3xl font-black text-[#1E0505] mt-1">
                      Rs. {(analytics?.totalRevenue || 0).toLocaleString()}
                    </p>
                    <p className="text-xs font-semibold text-gray-500 mt-1">
                      {analytics?.totalOrders || 0} total orders
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-4">
                  <h3 className="font-extrabold text-base text-[#1E0505] flex items-center gap-2">
                    <Award size={18} className="text-[#B80507]" /> Top Selling Items
                  </h3>
                  {(analytics?.topItems || []).length === 0 ? (
                    <p className="text-sm text-gray-500">No sales recorded yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {analytics?.topItems.map((item, idx) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/40"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-7 h-7 rounded-full bg-[#B80507] text-[#FEBC01] text-xs font-extrabold flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-[#1E0505] truncate">{item.name}</p>
                              <p className="text-[11px] text-gray-500">{item.quantity} sold</p>
                            </div>
                          </div>
                          <span className="font-extrabold text-sm text-[#B80507] shrink-0">
                            Rs. {item.revenue.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ORDER HISTORY TAB */}
            {activeTab === 'history' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#1E0505]">Order History</h2>
                    <p className="text-xs text-gray-500">
                      Completed deliveries and cancelled order archive ({historyOrders.length}).
                    </p>
                  </div>
                </div>
                {historyOrders.length === 0 ? (
                  <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 text-sm text-gray-500 font-semibold">
                    No delivered or cancelled orders in history yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {historyOrders.map(renderOrderCard)}
                  </div>
                )}
              </div>
            )}

            {/* MANAGE WEBSITE TAB */}
            {activeTab === 'website' && <MenuManager initialCategory={websiteCategory} />}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-5 max-w-2xl">
                <div>
                  <h2 className="text-xl font-extrabold text-[#1E0505]">Branch &amp; System Settings</h2>
                  <p className="text-xs text-gray-500">
                    Restaurant details, storage backend, and dashboard refresh preferences.
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/40 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-[#1E0505]">Branch Name &amp; Address</p>
                      <p className="text-xs text-gray-600">
                        Hot N Tasty Roll &mdash; Shop #9, Malir 15, Muhabbat Nagar, Karachi
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#B80507] text-[#FEBC01] text-[11px] font-bold">
                      Open
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/40 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-[#1E0505]">Auto-Refresh Live Orders</p>
                      <p className="text-xs text-gray-600">
                        Automatically poll kitchen queue every 10 seconds
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAutoRefresh((v) => !v)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
                        autoRefresh
                          ? 'bg-[#B80507] text-[#FEBC01]'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {autoRefresh ? 'Enabled' : 'Paused'}
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Database size={18} className="text-[#B80507]" />
                      <div>
                        <p className="font-bold text-[#1E0505]">Database Storage Mode</p>
                        <p className="text-xs text-gray-600">
                          {storageMode === 'postgres'
                            ? 'Connected to Vercel Postgres / Neon'
                            : 'Local JSON File Dev Storage'}
                        </p>
                      </div>
                    </div>
                    <ShieldCheck size={18} className="text-[#B80507]" />
                  </div>
                </div>
              </div>
            )}
          </main>

          {/* Right Live Summary Sidebar (Visible on xl Dashboard only so other tools stay ultra-wide) */}
          {activeTab === 'dashboard' && (
            <aside className="hidden xl:flex w-[320px] bg-white border-l border-gray-200/80 flex-col justify-between p-5 space-y-5 sticky top-[65px] h-[calc(100vh-65px)] overflow-y-auto shrink-0">
              <div className="space-y-5">
                {/* Yellow Revenue Balance Card */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-[#1E0505]">Your Balance</h3>
                    <span className="text-[11px] font-bold text-[#B80507] bg-[#FFF5F5] px-2 py-0.5 rounded-full">
                      PKR Live
                    </span>
                  </div>
                  <div className="rounded-3xl bg-gradient-to-br from-[#FEBC01] via-[#FFD24A] to-[#FEBC01] p-5 border border-[#E5A800] shadow-sm space-y-3">
                    <div className="bg-white rounded-2xl p-3.5 shadow-sm">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        This Month Revenue
                      </p>
                      <p className="text-2xl font-black text-[#1E0505] mt-0.5">
                        Rs. {(analytics?.monthRevenue || 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div>
                        <p className="text-[10px] font-bold text-[#7A0305]">Today&apos;s Sales</p>
                        <p className="font-extrabold text-[#1E0505]">
                          Rs. {(analytics?.todayRevenue || 0).toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleExportCsv}
                        className="px-3 py-2 rounded-xl bg-[#B80507] text-[#FEBC01] font-extrabold text-[11px] hover:bg-[#960405] transition-colors inline-flex items-center gap-1"
                      >
                        <Download size={12} /> CSV
                      </button>
                    </div>
                  </div>
                </div>

                {/* Branch Address Card */}
                <div className="rounded-2xl bg-[#FFFDF8] border border-[#FEBC01]/50 p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-500">Active Branch</span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#B80507] text-[#FEBC01]">
                      Open Now
                    </span>
                  </div>
                  <p className="text-xs font-extrabold text-[#1E0505] flex items-center gap-1">
                    <MapPin size={13} className="text-[#B80507] shrink-0" />
                    Shop #9, Malir 15, Muhabbat Nagar
                  </p>
                </div>

                {/* Live Kitchen Order Queue */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-[#1E0505]">Order Queue</h3>
                    <button
                      type="button"
                      onClick={() => selectTab('orders')}
                      className="text-[11px] font-bold text-[#B80507] hover:underline"
                    >
                      View all ({activeQueueOrders.length})
                    </button>
                  </div>

                  {activeQueueOrders.length === 0 ? (
                    <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-gray-200 text-center space-y-1">
                      <CheckCircle2 size={20} className="mx-auto text-[#B80507]" />
                      <p className="text-xs font-bold text-gray-700">Kitchen queue clear</p>
                      <p className="text-[11px] text-gray-500">
                        New online &amp; Counter POS orders pop up automatically.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {activeQueueOrders.slice(0, 4).map((qOrder) => {
                        const badge = STATUS_BADGE[qOrder.status]
                        const nextAction: { label: string; status: OrderStatus } | null =
                          qOrder.status === 'pending'
                            ? { label: 'Prepare →', status: 'preparing' }
                            : qOrder.status === 'preparing'
                            ? { label: 'Ready →', status: 'ready' }
                            : qOrder.status === 'ready'
                            ? { label: 'Deliver ✓', status: 'delivered' }
                            : null

                        return (
                          <div
                            key={qOrder.id}
                            className="p-3 rounded-2xl bg-[#FFFDF8] border border-gray-200/80 space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-[#B80507]">
                                {qOrder.orderNumber}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                            </div>
                            <p className="text-[11px] font-semibold text-gray-700 truncate">
                              {qOrder.customerName} &bull; {qOrder.items.length} item(s)
                            </p>
                            <div className="flex items-center justify-between gap-2 pt-1">
                              <span className="text-xs font-extrabold text-[#1E0505]">
                                Rs. {qOrder.total.toLocaleString()}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => setReceiptOrder(qOrder)}
                                  className="p-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:text-[#B80507]"
                                  title="Print receipt"
                                >
                                  <Printer size={12} />
                                </button>
                                {nextAction && (
                                  <button
                                    type="button"
                                    disabled={busyOrderId === qOrder.id}
                                    onClick={() => handleStatusChange(qOrder.id, nextAction.status)}
                                    className="px-2.5 py-1 rounded-xl bg-[#B80507] text-[#FEBC01] hover:bg-[#960405] text-[10px] font-extrabold transition-colors"
                                  >
                                    {nextAction.label}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500">
                <span>Powered by Orvex360</span>
                <span className="font-bold text-[#B80507]">{storageMode}</span>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* 80mm Thermal Receipt Modal */}
      <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
    </div>
  )
}
