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
}

export type CartItem = {
  item: Item
  quantity: number
  instructions?: string
}

export type Branch = {
  id: string
  name: string
  address: string
  isOpen: boolean
}
