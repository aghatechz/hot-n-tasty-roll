import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/auth'
import { computeRevenueAnalytics, getStorageMode, listOrders } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const session = getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const allOrders = await listOrders()
    const analytics = computeRevenueAnalytics(allOrders)

    const { searchParams } = new URL(request.url)
    const statusFilter = searchParams.get('status')?.trim().toLowerCase() || 'all'
    const query = searchParams.get('q')?.trim().toLowerCase() || ''

    const filteredOrders = allOrders.filter((order) => {
      if (statusFilter !== 'all' && order.status !== statusFilter) {
        return false
      }
      if (query) {
        const matches =
          order.orderNumber.toLowerCase().includes(query) ||
          order.customerName.toLowerCase().includes(query) ||
          order.customerPhone.toLowerCase().includes(query) ||
          order.address.toLowerCase().includes(query)
        if (!matches) return false
      }
      return true
    })

    return NextResponse.json({
      orders: filteredOrders,
      analytics,
      storageMode: getStorageMode()
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch orders.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

