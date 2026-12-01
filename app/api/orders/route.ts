import { NextResponse } from 'next/server'
import { createOrder } from '@/lib/db'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'
import { validateAndPriceOrder } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const ip = getClientIp(request.headers)
  const limit = checkRateLimit(`order:${ip}`, 15, 10 * 60 * 1000)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many order attempts. Please wait ${limit.retryAfterSeconds}s and try again.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    )
  }

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const validated = await validateAndPriceOrder(body)
  if (validated.ok === false) {
    return NextResponse.json({ error: validated.error }, { status: 400 })
  }

  try {
    const order = await createOrder(validated.data)
    return NextResponse.json({ success: true, order }, { status: 201 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to save order.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
