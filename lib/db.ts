import { neon } from '@neondatabase/serverless'
import { randomUUID } from 'crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'fs'
import path from 'path'
import { OrderItemRecord, OrderRecord, OrderStatus, PaymentMethod, RevenueAnalytics } from '@/types'
import { ValidatedOrderPayload } from './validation'

const LOCAL_DB_PATH = path.join(process.cwd(), 'data', 'orders.local.json')

let schemaReadyPromise: Promise<void> | null = null

function getPostgresUrl(): string | null {
  const url =
    process.env.POSTGRES_URL?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    process.env.NEON_DATABASE_URL?.trim()
  return url || null
}

export function getStorageMode(): 'postgres' | 'local-file' {
  return getPostgresUrl() ? 'postgres' : 'local-file'
}

function getSqlClient() {
  const url = getPostgresUrl()
  if (!url) {
    if (process.env.VERCEL === '1') {
      throw new Error(
        'Database not configured on Vercel. Please connect Vercel Postgres / Neon (POSTGRES_URL or DATABASE_URL) in Project Settings -> Storage / Environment Variables.'
      )
    }
    return null
  }
  return neon(url)
}

async function ensureSchema(sql: ReturnType<typeof neon>) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS orders (
          id TEXT PRIMARY KEY,
          order_number TEXT NOT NULL UNIQUE,
          customer_name TEXT NOT NULL,
          customer_phone TEXT NOT NULL,
          order_type TEXT NOT NULL,
          location TEXT NOT NULL,
          address TEXT NOT NULL,
          notes TEXT NOT NULL DEFAULT '',
          payment_method TEXT NOT NULL DEFAULT 'cash',
          items JSONB NOT NULL,
          subtotal INTEGER NOT NULL,
          delivery_fee INTEGER NOT NULL,
          total INTEGER NOT NULL,
          has_price_on_call_items BOOLEAN NOT NULL DEFAULT FALSE,
          status TEXT NOT NULL DEFAULT 'pending',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC)`
      await sql`CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status)`
    })().catch((err) => {
      schemaReadyPromise = null
      throw err
    })
  }
  return schemaReadyPromise
}

function mapDbRow(row: Record<string, unknown>): OrderRecord {
  const parsedItems =
    typeof row.items === 'string'
      ? (JSON.parse(row.items) as OrderItemRecord[])
      : (row.items as OrderItemRecord[])

  return {
    id: String(row.id),
    orderNumber: String(row.order_number),
    customerName: String(row.customer_name),
    customerPhone: String(row.customer_phone),
    orderType: row.order_type === 'pickup' ? 'pickup' : 'delivery',
    location: String(row.location),
    address: String(row.address),
    notes: String(row.notes || ''),
    paymentMethod: (['cash', 'easypaisa', 'jazzcash', 'card'].includes(String(row.payment_method))
      ? String(row.payment_method)
      : 'cash') as PaymentMethod,
    items: Array.isArray(parsedItems) ? parsedItems : [],
    subtotal: Number(row.subtotal),
    deliveryFee: Number(row.delivery_fee),
    total: Number(row.total),
    hasPriceOnCallItems: Boolean(row.has_price_on_call_items),
    status: String(row.status) as OrderStatus,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString()
  }
}

function readLocalOrders(): OrderRecord[] {
  if (!existsSync(LOCAL_DB_PATH)) {
    return []
  }
  try {
    const raw = readFileSync(LOCAL_DB_PATH, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as OrderRecord[]) : []
  } catch {
    return []
  }
}

function writeLocalOrders(orders: OrderRecord[]) {
  const dir = path.dirname(LOCAL_DB_PATH)
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  const tmpPath = `${LOCAL_DB_PATH}.${process.pid}.tmp`
  writeFileSync(tmpPath, JSON.stringify(orders, null, 2), 'utf8')
  renameSync(tmpPath, LOCAL_DB_PATH)
}

function generateOrderNumber(): string {
  const now = new Date()
  const pk = new Date(now.getTime() + 5 * 60 * 60 * 1000)
  const mm = String(pk.getUTCMonth() + 1).padStart(2, '0')
  const dd = String(pk.getUTCDate()).padStart(2, '0')
  const rand = String(Math.floor(1000 + Math.random() * 9000))
  return `HNT-${mm}${dd}-${rand}`
}

export async function createOrder(payload: ValidatedOrderPayload): Promise<OrderRecord> {
  const nowIso = new Date().toISOString()
  const record: OrderRecord = {
    id: randomUUID(),
    orderNumber: generateOrderNumber(),
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    orderType: payload.orderType,
    location: payload.location,
    address: payload.address,
    notes: payload.notes,
    paymentMethod: payload.paymentMethod || 'cash',
    items: payload.items,
    subtotal: payload.subtotal,
    deliveryFee: payload.deliveryFee,
    total: payload.total,
    hasPriceOnCallItems: payload.hasPriceOnCallItems,
    status: 'pending',
    createdAt: nowIso,
    updatedAt: nowIso
  }

  const sql = getSqlClient()
  if (sql) {
    await ensureSchema(sql)
    const rows = await sql`
      INSERT INTO orders (
        id, order_number, customer_name, customer_phone, order_type,
        location, address, notes, payment_method, items,
        subtotal, delivery_fee, total, has_price_on_call_items,
        status, created_at, updated_at
      ) VALUES (
        ${record.id}, ${record.orderNumber}, ${record.customerName}, ${record.customerPhone}, ${record.orderType},
        ${record.location}, ${record.address}, ${record.notes}, ${record.paymentMethod}, ${JSON.stringify(record.items)}::jsonb,
        ${record.subtotal}, ${record.deliveryFee}, ${record.total}, ${record.hasPriceOnCallItems},
        ${record.status}, ${record.createdAt}, ${record.updatedAt}
      )
      RETURNING *
    `
    return mapDbRow(rows[0] as Record<string, unknown>)
  }

  const orders = readLocalOrders()
  orders.unshift(record)
  writeLocalOrders(orders)
  return record
}

export async function listOrders(): Promise<OrderRecord[]> {
  const sql = getSqlClient()
  if (sql) {
    await ensureSchema(sql)
    const rows = await sql`
      SELECT * FROM orders ORDER BY created_at DESC LIMIT 1000
    `
    return (rows as Record<string, unknown>[]).map(mapDbRow)
  }

  return readLocalOrders().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<OrderRecord | null> {
  const updatedAt = new Date().toISOString()
  const sql = getSqlClient()
  if (sql) {
    await ensureSchema(sql)
    const rows = await sql`
      UPDATE orders
      SET status = ${status}, updated_at = ${updatedAt}
      WHERE id = ${id}
      RETURNING *
    `
    if (rows.length === 0) return null
    return mapDbRow(rows[0] as Record<string, unknown>)
  }

  const orders = readLocalOrders()
  const idx = orders.findIndex((o) => o.id === id)
  if (idx === -1) return null
  orders[idx] = { ...orders[idx], status, updatedAt }
  writeLocalOrders(orders)
  return orders[idx]
}

export async function deleteOrderById(id: string): Promise<boolean> {
  const sql = getSqlClient()
  if (sql) {
    await ensureSchema(sql)
    const rows = await sql`DELETE FROM orders WHERE id = ${id} RETURNING id`
    return rows.length > 0
  }

  const orders = readLocalOrders()
  const filtered = orders.filter((o) => o.id !== id)
  if (filtered.length === orders.length) return false
  writeLocalOrders(filtered)
  return true
}

function toKarachiParts(dateInput: Date | string): {
  dateKey: string
  monthKey: string
  dayLabel: string
  monthLabel: string
} {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  // Asia/Karachi is fixed UTC+5 (no DST)
  const pk = new Date(d.getTime() + 5 * 60 * 60 * 1000)
  const year = pk.getUTCFullYear()
  const month = String(pk.getUTCMonth() + 1).padStart(2, '0')
  const day = String(pk.getUTCDate()).padStart(2, '0')

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const mName = monthNames[pk.getUTCMonth()]

  return {
    dateKey: `${year}-${month}-${day}`,
    monthKey: `${year}-${month}`,
    dayLabel: `${day} ${mName}`,
    monthLabel: `${mName} ${year}`
  }
}

export function computeRevenueAnalytics(orders: OrderRecord[]): RevenueAnalytics {
  const now = new Date()
  const todayPk = toKarachiParts(now)

  const dailyMap = new Map<string, { label: string; revenue: number; orders: number }>()
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    const parts = toKarachiParts(d)
    dailyMap.set(parts.dateKey, { label: parts.dayLabel, revenue: 0, orders: 0 })
  }

  const monthlyMap = new Map<string, { label: string; revenue: number; orders: number }>()
  const nowPk = new Date(now.getTime() + 5 * 60 * 60 * 1000)
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  for (let i = 11; i >= 0; i--) {
    const ref = new Date(Date.UTC(nowPk.getUTCFullYear(), nowPk.getUTCMonth() - i, 1))
    const key = `${ref.getUTCFullYear()}-${String(ref.getUTCMonth() + 1).padStart(2, '0')}`
    const label = `${monthNames[ref.getUTCMonth()]} ${ref.getUTCFullYear()}`
    monthlyMap.set(key, { label, revenue: 0, orders: 0 })
  }

  const topItemsMap = new Map<string, { quantity: number; revenue: number }>()

  let todayRevenue = 0
  let todayOrders = 0
  let monthRevenue = 0
  let monthOrders = 0
  let totalRevenue = 0
  let totalOrders = 0
  let pendingOrders = 0
  let activeOrders = 0
  let cancelledOrders = 0

  for (const order of orders) {
    if (order.status === 'pending') pendingOrders += 1
    if (order.status === 'pending' || order.status === 'preparing' || order.status === 'ready') {
      activeOrders += 1
    }
    if (order.status === 'cancelled') {
      cancelledOrders += 1
      continue
    }

    totalRevenue += order.total
    totalOrders += 1

    const parts = toKarachiParts(order.createdAt)
    if (parts.dateKey === todayPk.dateKey) {
      todayRevenue += order.total
      todayOrders += 1
    }
    if (parts.monthKey === todayPk.monthKey) {
      monthRevenue += order.total
      monthOrders += 1
    }

    const dayEntry = dailyMap.get(parts.dateKey)
    if (dayEntry) {
      dayEntry.revenue += order.total
      dayEntry.orders += 1
    }

    const monthEntry = monthlyMap.get(parts.monthKey)
    if (monthEntry) {
      monthEntry.revenue += order.total
      monthEntry.orders += 1
    }

    for (const item of order.items) {
      const label = item.variantLabel ? `${item.name} (${item.variantLabel})` : item.name
      const prev = topItemsMap.get(label) || { quantity: 0, revenue: 0 }
      prev.quantity += item.quantity
      prev.revenue += item.lineTotal
      topItemsMap.set(label, prev)
    }
  }

  const dailySeries = Array.from(dailyMap.entries()).map(([date, val]) => ({
    date,
    ...val
  }))

  const monthlySeries = Array.from(monthlyMap.entries()).map(([month, val]) => ({
    month,
    ...val
  }))

  const topItems = Array.from(topItemsMap.entries())
    .map(([name, stats]) => ({ name, ...stats }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 8)

  return {
    todayRevenue,
    todayOrders,
    monthRevenue,
    monthOrders,
    totalRevenue,
    totalOrders,
    pendingOrders,
    activeOrders,
    cancelledOrders,
    dailySeries,
    monthlySeries,
    topItems
  }
}

