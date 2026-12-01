import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/auth'
import { MenuItemOverride, resetOrDeleteMenuItem, saveMenuItemOverride } from '@/lib/menuStore'
import { ItemVariant } from '@/types'

export const dynamic = 'force-dynamic'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const patch: MenuItemOverride = {}

  if (typeof body.name === 'string') {
    const name = body.name.trim().slice(0, 100)
    if (name.length < 2) {
      return NextResponse.json({ error: 'Name must be at least 2 characters.' }, { status: 400 })
    }
    patch.name = name
  }

  if (typeof body.description === 'string') {
    patch.description = body.description.trim().slice(0, 350)
  }

  if (typeof body.category === 'string' && body.category.trim()) {
    patch.category = body.category.trim().slice(0, 60)
  }

  if (typeof body.image === 'string' && body.image.trim()) {
    patch.image = body.image.trim().slice(0, 300)
  }

  if (body.price !== undefined) {
    const price = Number(body.price)
    if (!Number.isFinite(price) || price < 0 || price > 100000) {
      return NextResponse.json({ error: 'Price must be between 0 and 100,000.' }, { status: 400 })
    }
    patch.price = Math.round(price)
  }

  if (Array.isArray(body.variants)) {
    const sanitizedVariants: ItemVariant[] = []
    for (const v of body.variants) {
      const label = typeof v?.label === 'string' ? v.label.trim().slice(0, 30) : ''
      const vPrice = Number(v?.price)
      if (!label || !Number.isFinite(vPrice) || vPrice < 0 || vPrice > 100000) {
        return NextResponse.json({ error: 'Invalid size variant price or label.' }, { status: 400 })
      }
      sanitizedVariants.push({ label, price: Math.round(vPrice) })
    }
    patch.variants = sanitizedVariants
    if (sanitizedVariants.length > 0 && patch.price === undefined) {
      patch.price = sanitizedVariants[0].price
    }
  }

  if (typeof body.isPopular === 'boolean') patch.isPopular = body.isPopular
  if (typeof body.isSpicy === 'boolean') patch.isSpicy = body.isSpicy
  if (typeof body.hidden === 'boolean') patch.hidden = body.hidden

  try {
    const updated = await saveMenuItemOverride(params.id, patch)
    if (!updated) {
      return NextResponse.json({ error: 'Menu item not found.' }, { status: 404 })
    }
    return NextResponse.json({ success: true, item: updated })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update menu item.'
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
    await resetOrDeleteMenuItem(params.id)
    return NextResponse.json({ success: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to reset item.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

