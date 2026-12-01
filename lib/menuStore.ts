import { neon } from '@neondatabase/serverless'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'fs'
import path from 'path'
import { categories as defaultCategories, items as defaultItems } from '@/data/menuData'
import { Item, ItemVariant } from '@/types'

export type MenuItemOverride = {
  name?: string
  description?: string
  price?: number
  category?: string
  image?: string
  isPopular?: boolean
  isSpicy?: boolean
  variants?: ItemVariant[]
  hidden?: boolean
}

type LocalMenuStore = {
  overrides: Record<string, MenuItemOverride>
  customItems: Item[]
  deliveryFee: number
}

const LOCAL_MENU_PATH = path.join(process.cwd(), 'data', 'menu.local.json')
export const DEFAULT_DELIVERY_FEE = 150

let menuSchemaReady: Promise<void> | null = null

function getPostgresUrl(): string | null {
  const url =
    process.env.POSTGRES_URL?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    process.env.NEON_DATABASE_URL?.trim()
  return url || null
}

function getSqlClient() {
  const url = getPostgresUrl()
  if (!url) {
    if (process.env.VERCEL === '1') {
      throw new Error(
        'Database not configured on Vercel. Connect Vercel Postgres / Neon (POSTGRES_URL or DATABASE_URL).'
      )
    }
    return null
  }
  return neon(url)
}

async function ensureMenuSchema(sql: ReturnType<typeof neon>) {
  if (!menuSchemaReady) {
    menuSchemaReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS menu_overrides (
          item_id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          is_custom BOOLEAN NOT NULL DEFAULT FALSE,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS site_settings (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
    })().catch((err) => {
      menuSchemaReady = null
      throw err
    })
  }
  return menuSchemaReady
}

function readLocalStore(): LocalMenuStore {
  if (!existsSync(LOCAL_MENU_PATH)) {
    return { overrides: {}, customItems: [], deliveryFee: DEFAULT_DELIVERY_FEE }
  }
  try {
    const raw = readFileSync(LOCAL_MENU_PATH, 'utf8')
    const parsed = JSON.parse(raw) as Partial<LocalMenuStore>
    return {
      overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
      customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
      deliveryFee:
        typeof parsed.deliveryFee === 'number' && parsed.deliveryFee >= 0
          ? parsed.deliveryFee
          : DEFAULT_DELIVERY_FEE
    }
  } catch {
    return { overrides: {}, customItems: [], deliveryFee: DEFAULT_DELIVERY_FEE }
  }
}

function writeLocalStore(store: LocalMenuStore) {
  const dir = path.dirname(LOCAL_MENU_PATH)
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  const tmp = `${LOCAL_MENU_PATH}.${process.pid}.tmp`
  writeFileSync(tmp, JSON.stringify(store, null, 2), 'utf8')
  renameSync(tmp, LOCAL_MENU_PATH)
}

export function formatItemPrice(price: number, variants?: ItemVariant[]): string {
  if (variants && variants.length > 0) {
    const prices = variants.map((v) => v.price).sort((a, b) => a - b)
    const min = prices[0]
    const max = prices[prices.length - 1]
    if (min === max) return `Rs. ${min.toLocaleString()}`
    return `Rs. ${min.toLocaleString()} – ${max.toLocaleString()}`
  }
  return price > 0 ? `Rs. ${price.toLocaleString()}` : 'Price on Call'
}

async function loadStore(): Promise<LocalMenuStore> {
  const sql = getSqlClient()
  if (!sql) {
    return readLocalStore()
  }

  await ensureMenuSchema(sql)
  const overrideRows = await sql`SELECT item_id, data, is_custom FROM menu_overrides`
  const settingRows = await sql`SELECT key, value FROM site_settings WHERE key = 'deliveryFee'`

  const overrides: Record<string, MenuItemOverride> = {}
  const customItems: Item[] = []

  for (const row of overrideRows as Array<{
    item_id: string
    data: MenuItemOverride | Item
    is_custom: boolean
  }>) {
    if (row.is_custom) {
      customItems.push(row.data as Item)
    } else {
      overrides[row.item_id] = row.data as MenuItemOverride
    }
  }

  let deliveryFee = DEFAULT_DELIVERY_FEE
  if (settingRows.length > 0) {
    const val = (settingRows[0] as { value: { amount?: number } }).value
    if (typeof val?.amount === 'number' && val.amount >= 0) {
      deliveryFee = val.amount
    }
  }

  return { overrides, customItems, deliveryFee }
}

export async function getLiveMenuCatalog(): Promise<{
  items: Item[]
  categories: string[]
  deliveryFee: number
  overridesCount: number
}> {
  const store = await loadStore()

  const mergedDefaults: Item[] = defaultItems.map((base) => {
    const patch = store.overrides[base.id]
    if (!patch) return base

    const nextVariants =
      Array.isArray(patch.variants) && patch.variants.length > 0
        ? patch.variants
        : base.variants
    const nextPrice =
      typeof patch.price === 'number'
        ? patch.price
        : nextVariants && nextVariants.length > 0
          ? nextVariants[0].price
          : base.price

    return {
      ...base,
      name: patch.name ?? base.name,
      description: patch.description ?? base.description,
      category: patch.category ?? base.category,
      image: patch.image ?? base.image,
      price: nextPrice,
      variants: nextVariants,
      priceFormatted: formatItemPrice(nextPrice, nextVariants),
      isPopular: typeof patch.isPopular === 'boolean' ? patch.isPopular : base.isPopular,
      isSpicy: typeof patch.isSpicy === 'boolean' ? patch.isSpicy : base.isSpicy,
      hidden: Boolean(patch.hidden),
      isCustomized: true
    }
  })

  const customWithPrices = store.customItems.map((ci) => ({
    ...ci,
    priceFormatted: formatItemPrice(ci.price, ci.variants),
    isCustom: true,
    isCustomized: true
  }))

  const allItems = [...customWithPrices, ...mergedDefaults]
  const extraCategories = Array.from(
    new Set(allItems.map((i) => i.category).filter((c) => !defaultCategories.includes(c)))
  )

  return {
    items: allItems,
    categories: [...defaultCategories, ...extraCategories],
    deliveryFee: store.deliveryFee,
    overridesCount: Object.keys(store.overrides).length + store.customItems.length
  }
}

export async function saveMenuItemOverride(
  itemId: string,
  patch: MenuItemOverride
): Promise<Item | null> {
  const sql = getSqlClient()
  const baseItem = defaultItems.find((i) => i.id === itemId)

  if (!sql) {
    const store = readLocalStore()
    if (baseItem) {
      store.overrides[itemId] = { ...(store.overrides[itemId] || {}), ...patch }
      writeLocalStore(store)
    } else {
      const idx = store.customItems.findIndex((c) => c.id === itemId)
      if (idx === -1) return null
      const current = store.customItems[idx]
      const nextVariants = patch.variants ?? current.variants
      const nextPrice =
        typeof patch.price === 'number'
          ? patch.price
          : nextVariants && nextVariants.length > 0
            ? nextVariants[0].price
            : current.price
      store.customItems[idx] = {
        ...current,
        ...patch,
        price: nextPrice,
        variants: nextVariants,
        priceFormatted: formatItemPrice(nextPrice, nextVariants),
        isCustom: true
      }
      writeLocalStore(store)
    }
    const catalog = await getLiveMenuCatalog()
    return catalog.items.find((i) => i.id === itemId) || null
  }

  await ensureMenuSchema(sql)
  if (baseItem) {
    const existing = await sql`SELECT data FROM menu_overrides WHERE item_id = ${itemId}`
    const merged = {
      ...(existing.length > 0 ? (existing[0] as { data: MenuItemOverride }).data : {}),
      ...patch
    }
    await sql`
      INSERT INTO menu_overrides (item_id, data, is_custom, updated_at)
      VALUES (${itemId}, ${JSON.stringify(merged)}::jsonb, FALSE, NOW())
      ON CONFLICT (item_id) DO UPDATE
      SET data = EXCLUDED.data, updated_at = NOW()
    `
  } else {
    const existing = await sql`SELECT data FROM menu_overrides WHERE item_id = ${itemId} AND is_custom = TRUE`
    if (existing.length === 0) return null
    const current = (existing[0] as { data: Item }).data
    const nextVariants = patch.variants ?? current.variants
    const nextPrice =
      typeof patch.price === 'number'
        ? patch.price
        : nextVariants && nextVariants.length > 0
          ? nextVariants[0].price
          : current.price
    const updated: Item = {
      ...current,
      ...patch,
      price: nextPrice,
      variants: nextVariants,
      priceFormatted: formatItemPrice(nextPrice, nextVariants),
      isCustom: true
    }
    await sql`
      UPDATE menu_overrides SET data = ${JSON.stringify(updated)}::jsonb, updated_at = NOW()
      WHERE item_id = ${itemId}
    `
  }

  const catalog = await getLiveMenuCatalog()
  return catalog.items.find((i) => i.id === itemId) || null
}

export async function addCustomMenuItem(input: {
  name: string
  description: string
  price: number
  category: string
  image: string
  isPopular?: boolean
  isSpicy?: boolean
  variants?: ItemVariant[]
}): Promise<Item> {
  const newItem: Item = {
    id: `custom-${Date.now().toString(36)}`,
    name: input.name,
    description: input.description,
    price: input.variants && input.variants.length > 0 ? input.variants[0].price : input.price,
    priceFormatted: formatItemPrice(input.price, input.variants),
    category: input.category,
    image: input.image || '/menu/deal-01.png',
    isPopular: Boolean(input.isPopular),
    isSpicy: Boolean(input.isSpicy),
    variants: input.variants && input.variants.length > 0 ? input.variants : undefined,
    isCustom: true,
    isCustomized: true
  }

  const sql = getSqlClient()
  if (!sql) {
    const store = readLocalStore()
    store.customItems.unshift(newItem)
    writeLocalStore(store)
    return newItem
  }

  await ensureMenuSchema(sql)
  await sql`
    INSERT INTO menu_overrides (item_id, data, is_custom, updated_at)
    VALUES (${newItem.id}, ${JSON.stringify(newItem)}::jsonb, TRUE, NOW())
  `
  return newItem
}

export async function resetOrDeleteMenuItem(itemId: string): Promise<boolean> {
  const sql = getSqlClient()
  if (!sql) {
    const store = readLocalStore()
    const hadOverride = Boolean(store.overrides[itemId])
    const prevLen = store.customItems.length
    delete store.overrides[itemId]
    store.customItems = store.customItems.filter((c) => c.id !== itemId)
    writeLocalStore(store)
    return hadOverride || store.customItems.length < prevLen
  }

  await ensureMenuSchema(sql)
  const rows = await sql`DELETE FROM menu_overrides WHERE item_id = ${itemId} RETURNING item_id`
  return rows.length > 0
}

export async function updateDeliveryFee(amount: number): Promise<number> {
  const sanitized = Math.max(0, Math.min(2000, Math.round(amount)))
  const sql = getSqlClient()
  if (!sql) {
    const store = readLocalStore()
    store.deliveryFee = sanitized
    writeLocalStore(store)
    return sanitized
  }

  await ensureMenuSchema(sql)
  await sql`
    INSERT INTO site_settings (key, value, updated_at)
    VALUES ('deliveryFee', ${JSON.stringify({ amount: sanitized })}::jsonb, NOW())
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
  `
  return sanitized
}

