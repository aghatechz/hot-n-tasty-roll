import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/auth'
import { addCustomMenuItem, getLiveMenuCatalog, updateDeliveryFee } from '@/lib/menuStore'
import { ItemVariant } from '@/types'

export const dynamic = 'force-dynamic'

export async function GET() {
  const session = getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const catalog = await getLiveMenuCatalog()
    return NextResponse.json(catalog)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load menu.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(request: Request) {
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

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : ''
  const description = typeof body.description === 'string' ? body.description.trim().slice(0, 350) : ''
  const category = typeof body.category === 'string' ? body.category.trim().slice(0, 60) : ''
  const image = typeof body.image === 'string' ? body.image.trim().slice(0, 300) : '/menu/deal-01.png'
  const price = Number(body.price)

  if (name.length < 2) {
    return NextResponse.json({ error: 'Item name must be at least 2 characters.' }, { status: 400 })
  }
  if (!category) {
    return NextResponse.json({ error: 'Category is required.' }, { status: 400 })
  }
  if (!Number.isFinite(price) || price < 0 || price > 100000) {
    return NextResponse.json({ error: 'Price must be between 0 and 100,000.' }, { status: 400 })
  }

  let variants: ItemVariant[] | undefined
  if (Array.isArray(body.variants) && body.variants.length > 0) {
    variants = body.variants
      .map((v) => ({
        label: typeof v?.label === 'string' ? v.label.trim().slice(0, 30) : '',
        price: Number(v?.price)
      }))
      .filter((v) => v.label.length > 0 && Number.isFinite(v.price) && v.price >= 0)
  }

  try {
    const item = await addCustomMenuItem({
      name,
      description,
      price: Math.round(price),
      category,
      image,
      isPopular: Boolean(body.isPopular),
      isSpicy: Boolean(body.isSpicy),
      variants
    })
    return NextResponse.json({ success: true, item }, { status: 201 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create item.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  const session = getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: { deliveryFee?: unknown }
  try {
    body = (await request.json()) as { deliveryFee?: unknown }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const fee = Number(body.deliveryFee)
  if (!Number.isFinite(fee) || fee < 0 || fee > 2000) {
    return NextResponse.json({ error: 'Delivery fee must be between 0 and 2000.' }, { status: 400 })
  }

  try {
    const updatedFee = await updateDeliveryFee(fee)
    return NextResponse.json({ success: true, deliveryFee: updatedFee })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update delivery fee.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

