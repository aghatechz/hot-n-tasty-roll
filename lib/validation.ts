import { getLiveMenuCatalog } from '@/lib/menuStore'
import { OrderItemRecord, OrderStatus, PaymentMethod } from '@/types'

export const VALID_PAYMENT_METHODS: PaymentMethod[] = ['cash', 'easypaisa', 'jazzcash', 'card']

export const VALID_ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'preparing',
  'ready',
  'delivered',
  'cancelled'
]

type RawOrderItemInput = {
  itemId?: unknown
  quantity?: unknown
  variantLabel?: unknown
  instructions?: unknown
}

export type ValidatedOrderPayload = {
  customerName: string
  customerPhone: string
  orderType: 'delivery' | 'pickup'
  location: string
  address: string
  notes: string
  paymentMethod: PaymentMethod
  items: OrderItemRecord[]
  subtotal: number
  deliveryFee: number
  total: number
  hasPriceOnCallItems: boolean
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return ''
  return val.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen)
}

/**
 * Validates customer order payload and recalculates all item prices
 * authoritatively from the live menu catalog so client price tampering is impossible.
 */
export async function validateAndPriceOrder(
  body: Record<string, unknown>
): Promise<{ ok: true; data: ValidatedOrderPayload } | { ok: false; error: string }> {
  const customerName = cleanText(body.customerName, 80)
  const customerPhone = cleanText(body.customerPhone, 25)
  const orderType =
    body.orderType === 'pickup' ? 'pickup' : body.orderType === 'delivery' ? 'delivery' : null
  const location = cleanText(body.location, 120) || 'Malir 15, Muhabbat Nagar, Karachi'
  const address = cleanText(body.address, 250)
  const notes = cleanText(body.notes, 300)
  const rawPayment = typeof body.paymentMethod === 'string' ? body.paymentMethod.trim().toLowerCase() : 'cash'
  const paymentMethod: PaymentMethod = VALID_PAYMENT_METHODS.includes(rawPayment as PaymentMethod)
    ? (rawPayment as PaymentMethod)
    : 'cash'

  if (customerName.length < 2) {
    return { ok: false, error: 'Please enter a valid customer name (at least 2 characters).' }
  }

  const digitsOnly = customerPhone.replace(/[^0-9]/g, '')
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return { ok: false, error: 'Please enter a valid phone number (e.g. 0312-8456850).' }
  }

  if (!orderType) {
    return { ok: false, error: 'Invalid order type. Must be delivery or pickup.' }
  }

  if (orderType === 'delivery' && address.length < 5) {
    return { ok: false, error: 'Please enter your complete delivery address (house/street/sector).' }
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    return { ok: false, error: 'Order must include between 1 and 50 line items.' }
  }

  const catalog = await getLiveMenuCatalog()
  const menuById = new Map(catalog.items.filter((m) => !m.hidden).map((m) => [m.id, m]))
  const pricedItems: OrderItemRecord[] = []
  let subtotal = 0
  let hasPriceOnCallItems = false

  for (const rawEntry of body.items as RawOrderItemInput[]) {
    if (!rawEntry || typeof rawEntry !== 'object') {
      return { ok: false, error: 'Malformed item in order.' }
    }
    const itemId = cleanText(rawEntry.itemId, 48)
    const menuItem = menuById.get(itemId)
    if (!menuItem) {
      return { ok: false, error: `Menu item "${itemId}" is unavailable.` }
    }

    const qty = Number(rawEntry.quantity)
    if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
      return { ok: false, error: `Invalid quantity for "${menuItem.name}".` }
    }

    let unitPrice = menuItem.price
    let variantLabel: string | undefined

    if (menuItem.variants && menuItem.variants.length > 0) {
      const requestedLabel = cleanText(rawEntry.variantLabel, 40)
      const matched = menuItem.variants.find((v) => v.label === requestedLabel) || menuItem.variants[0]
      unitPrice = matched.price
      variantLabel = matched.label
    }

    if (unitPrice === 0) {
      hasPriceOnCallItems = true
    }

    const lineTotal = unitPrice * qty
    subtotal += lineTotal

    const instructions = cleanText(rawEntry.instructions, 200)
    pricedItems.push({
      itemId: menuItem.id,
      name: menuItem.name,
      variantLabel,
      unitPrice,
      quantity: qty,
      lineTotal,
      instructions: instructions || undefined
    })
  }

  const deliveryFee = orderType === 'delivery' ? catalog.deliveryFee : 0
  const total = subtotal + deliveryFee

  return {
    ok: true,
    data: {
      customerName,
      customerPhone,
      orderType,
      location,
      address: orderType === 'pickup' ? 'Self Pick-Up at Shop #9, Malir 15, Karachi' : address,
      notes,
      paymentMethod,
      items: pricedItems,
      subtotal,
      deliveryFee,
      total,
      hasPriceOnCallItems
    }
  }
}

export function isValidOrderStatus(val: unknown): val is OrderStatus {
  return typeof val === 'string' && VALID_ORDER_STATUSES.includes(val as OrderStatus)
}
