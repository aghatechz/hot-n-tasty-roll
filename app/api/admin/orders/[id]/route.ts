import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/auth'
import { deleteOrderById, updateOrderStatus } from '@/lib/db'
import { isValidOrderStatus } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: { status?: unknown }
  try {
    body = (await request.json()) as { status?: unknown }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  if (!isValidOrderStatus(body.status)) {
    return NextResponse.json({ error: 'Invalid order status.' }, { status: 400 })
  }

  try {
    const updated = await updateOrderStatus(params.id, body.status)
    if (!updated) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 })
    }
    return NextResponse.json({ success: true, order: updated })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update order.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const deleted = await deleteOrderById(params.id)
    if (!deleted) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 })
    }
    return NextResponse.json({ success: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete order.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

