import { createHash, createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

export const ADMIN_COOKIE_NAME = 'hnt_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 12 // 12 hours

type SessionPayload = {
  sub: string
  iat: number
  exp: number
}

function getSessionSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim()
  if (envSecret && envSecret.length >= 16) {
    return envSecret
  }
  const password = process.env.ADMIN_PASSWORD?.trim() || ''
  if (process.env.NODE_ENV === 'production' && !envSecret) {
    throw new Error('ADMIN_SESSION_SECRET must be set in production.')
  }
  return createHash('sha256')
    .update(`hot-n-tasty-roll-dev-session:${password}`)
    .digest('hex')
}

function constantTimeMatch(a: string, b: string): boolean {
  const hashA = createHash('sha256').update(a).digest()
  const hashB = createHash('sha256').update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim())
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USERNAME?.trim() || 'admin'
  const expectedPass = process.env.ADMIN_PASSWORD?.trim()
  if (!expectedPass) {
    return false
  }
  return constantTimeMatch(username.trim(), expectedUser) && constantTimeMatch(password, expectedPass)
}

export function createSessionToken(username: string): string {
  const now = Math.floor(Date.now() / 1000)
  const payload: SessionPayload = {
    sub: username,
    iat: now,
    exp: now + SESSION_TTL_SECONDS
  }
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  const signature = createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url')
  return `${encodedPayload}.${signature}`
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null
  const [encodedPayload, signature] = token.split('.')
  if (!encodedPayload || !signature) return null

  let expectedSig: string
  try {
    expectedSig = createHmac('sha256', getSessionSecret())
      .update(encodedPayload)
      .digest('base64url')
  } catch {
    return null
  }

  if (!constantTimeMatch(signature, expectedSig)) {
    return null
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as SessionPayload
    const now = Math.floor(Date.now() / 1000)
    if (!decoded.sub || typeof decoded.exp !== 'number' || decoded.exp <= now) {
      return null
    }
    return decoded
  } catch {
    return null
  }
}

export function getAdminSession(): SessionPayload | null {
  const cookieStore = cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value
  return verifySessionToken(token)
}

export function getSessionCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS
  }
}

