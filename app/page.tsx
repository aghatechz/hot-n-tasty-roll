'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import MenuSections from '@/components/MenuSections'
import CustomerReviews from '@/components/CustomerReviews'
import InfoPanels from '@/components/InfoPanels'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import ItemModal from '@/components/ItemModal'
import LocationModal from '@/components/LocationModal'
import SearchModal from '@/components/SearchModal'
import FloatingWidgets from '@/components/FloatingWidgets'
import { items as defaultItems, categories as defaultCategories, branches } from '@/data/menuData'
import { Item, CartItem, ItemVariant } from '@/types'

const getCartKey = (itemId: string, variantLabel?: string, instructions?: string) =>
  `${itemId}__${variantLabel || ''}__${instructions || ''}`

export default function Home() {
  const [liveItems, setLiveItems] = useState<Item[]>(defaultItems)
  const [liveCategories, setLiveCategories] = useState<string[]>(defaultCategories)
  const [deliveryFee, setDeliveryFee] = useState<number>(150)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [selectedLocation, setSelectedLocation] = useState('Malir 15, Muhabbat Nagar, Karachi')
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery')
  const [isLocationOpen, setIsLocationOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/menu', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return
        if (Array.isArray(data.items) && data.items.length > 0) setLiveItems(data.items)
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setLiveCategories(data.categories)
        }
        if (typeof data.deliveryFee === 'number') setDeliveryFee(data.deliveryFee)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const totalCartItemsCount = cart.reduce((total, item) => total + item.quantity, 0)

  const handleAddToCart = (
    itemToAdd: Item,
    quantity: number = 1,
    instructions: string = '',
    selectedVariant?: ItemVariant
  ) => {
    const resolvedVariant = selectedVariant || itemToAdd.variants?.[0]
    const targetKey = getCartKey(itemToAdd.id, resolvedVariant?.label, instructions)

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (i) => getCartKey(i.item.id, i.selectedVariant?.label, i.instructions) === targetKey
      )
      if (existingIndex > -1) {
        const updated = [...prevCart]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        }
        return updated
      }
      return [
        ...prevCart,
        { item: itemToAdd, quantity, instructions, selectedVariant: resolvedVariant }
      ]
    })
  }

  const handleUpdateQuantity = (cartKey: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart((prev) =>
        prev.filter((i) => getCartKey(i.item.id, i.selectedVariant?.label, i.instructions) !== cartKey)
      )
    } else {
      setCart((prev) =>
        prev.map((i) =>
          getCartKey(i.item.id, i.selectedVariant?.label, i.instructions) === cartKey
            ? { ...i, quantity: newQuantity }
            : i
        )
      )
    }
  }

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) =>
      prev.filter((i) => getCartKey(i.item.id, i.selectedVariant?.label, i.instructions) !== cartKey)
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF6CC] font-sans antialiased text-gray-900 selection:bg-[#B80507] selection:text-[#FEBC01]">
      {/* Header Bar */}
      <Header
        cartCount={totalCartItemsCount}
        orderType={orderType}
        selectedLocation={selectedLocation}
        branches={branches}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenLocation={() => setIsLocationOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* Hero Food Slider Banner */}
        <Hero />

        {/* Category Navigation Strip & Dynamic Menu Grid */}
        <MenuSections
          items={liveItems}
          categories={liveCategories}
          onSelectItem={(item) => setSelectedItem(item)}
          onQuickAdd={(item) => handleAddToCart(item, 1)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Customer Reviews Section */}
        <CustomerReviews />

        {/* Info & Location Cards */}
        <InfoPanels />
      </main>

      {/* Footer Section */}
      <Footer />

      {/* Floating WhatsApp & Chatbot Widgets */}
      <FloatingWidgets onOpenSearch={() => setIsSearchOpen(true)} />

      {/* Item Detail Modal */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        menuItems={liveItems}
        orderType={orderType}
        selectedLocation={selectedLocation}
        deliveryFeeAmount={deliveryFee}
        onChangeOrderType={setOrderType}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onQuickAddItem={(item) => handleAddToCart(item, 1)}
        onClearCart={() => setCart([])}
      />

      {/* Location Selector Popup Modal */}
      <LocationModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
        selectedLocation={selectedLocation}
        orderType={orderType}
        onSave={(type, loc) => {
          setOrderType(type)
          setSelectedLocation(loc)
        }}
      />

      {/* Fullscreen Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        items={liveItems}
        onSelectItem={(item) => {
          setIsSearchOpen(false)
          setSelectedItem(item)
        }}
      />
    </div>
  )
}
