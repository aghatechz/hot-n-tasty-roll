export type ItemVariant = {
  label: string
  price: number
}

export type Item = {
  id: string
  name: string
  price: number
  priceFormatted: string
  category: string
  description: string
  image: string
  isPopular?: boolean
  isSpicy?: boolean
  variants?: ItemVariant[]
  hidden?: boolean
  isCustom?: boolean
  isCustomized?: boolean
}

export type CartItem = {
  item: Item
  quantity: number
  instructions?: string
  selectedVariant?: ItemVariant
}

export type Branch = {
  id: string
  name: string
  address: string
  isOpen: boolean
}

export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'ready'
  | 'delivered'
  | 'cancelled'

export type OrderItemRecord = {
  itemId: string
  name: string
  variantLabel?: string
  unitPrice: number
  quantity: number
  lineTotal: number
  instructions?: string
}

export type PaymentMethod = 'cash' | 'easypaisa' | 'jazzcash' | 'card'

export type OrderRecord = {
  id: string
  orderNumber: string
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
  status: OrderStatus
  createdAt: string
  updatedAt: string
}

export type DailyRevenuePoint = {
  date: string
  label: string
  revenue: number
  orders: number
}

export type MonthlyRevenuePoint = {
  month: string
  label: string
  revenue: number
  orders: number
}

export type TopSellingItem = {
  name: string
  quantity: number
  revenue: number
}

export type RevenueAnalytics = {
  todayRevenue: number
  todayOrders: number
  monthRevenue: number
  monthOrders: number
  totalRevenue: number
  totalOrders: number
  pendingOrders: number
  activeOrders: number
  cancelledOrders: number
  dailySeries: DailyRevenuePoint[]
  monthlySeries: MonthlyRevenuePoint[]
  topItems: TopSellingItem[]
}
