import { NextResponse } from 'next/server'
import {
  createSessionToken,
  getSessionCookieOptions,
  isAdminConfigured,
  verifyAdminCredentials
} from '@/lib/auth'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: 'Admin password is not configured on the server.' },
      { status: 503 }
    )
  }

  const ip = getClientIp(request.headers)
  const limit = checkRateLimit(`login:${ip}`, 5, 15 * 60 * 1000)
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed login attempts. Try again in ${limit.retryAfterSeconds}s.`
      },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    )
  }

  let body: { username?: unknown; password?: unknown }
  try {
    body = (await request.json()) as { username?: unknown; password?: unknown }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const username = typeof body.username === 'string' ? body.username : ''
  const password = typeof body.password === 'string' ? body.password : ''

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 })
  }

  const token = createSessionToken(username.trim() || 'admin')
  const response = NextResponse.json({ success: true, username: username.trim() || 'admin' })
  const cookieOpts = getSessionCookieOptions()
  response.cookies.set(cookieOpts.name, token, cookieOpts)
  return response
}

