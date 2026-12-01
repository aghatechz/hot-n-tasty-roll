import { NextResponse } from 'next/server'
import { getLiveMenuCatalog } from '@/lib/menuStore'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const catalog = await getLiveMenuCatalog()
    return NextResponse.json(
      {
        items: catalog.items.filter((i) => !i.hidden),
        categories: catalog.categories,
        deliveryFee: catalog.deliveryFee
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to load menu.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

