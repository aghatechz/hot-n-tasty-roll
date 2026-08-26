'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Announcement from '@/components/Announcement'
import Hero from '@/components/Hero'
import MenuSections from '@/components/MenuSections'
import InfoPanels from '@/components/InfoPanels'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import ItemModal from '@/components/ItemModal'
import LocationModal from '@/components/LocationModal'
import SearchModal from '@/components/SearchModal'
import FloatingWidgets from '@/components/FloatingWidgets'

import { CartItem, Item } from '@/types'

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery')
  const [selectedLocation, setSelectedLocation] = useState<string>('Akhtar Colony')
  const [activeItem, setActiveItem] = useState<Item | null>(null)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isLocationOpen, setIsLocationOpen] = useState(false)

  // Cart operations
  const handleAddToCart = (item: Item, quantity = 1, instructions = '') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.item.id === item.id)
      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex].quantity += quantity
        if (instructions) updated[existingIndex].instructions = instructions
        return updated
      }
      return [...prev, { item, quantity, instructions }]
    })
  }

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.item.id === id) {
            const newQty = ci.quantity + delta
            return newQty > 0 ? { ...ci, quantity: newQty } : null
          }
          return ci
        })
        .filter(Boolean) as CartItem[]
    )
  }

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((ci) => ci.item.id !== id))
  }

  const handleSaveLocation = (newType: 'delivery' | 'pickup', newLocation: string) => {
    setOrderType(newType)
    setSelectedLocation(newLocation)
  }

  const totalCartItemsCount = cart.reduce((sum, ci) => sum + ci.quantity, 0)

  return (
    <main className="min-h-screen bg-[#f8f6f0] text-[#222] font-sans antialiased">
      <Announcement />

      <Header
        cartCount={totalCartItemsCount}
        orderType={orderType}
        selectedLocation={selectedLocation}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenLocation={() => setIsLocationOpen(true)}
      />

      <div>
        <Hero />
        <MenuSections
          onSelectItem={(item) => setActiveItem(item)}
          onQuickAdd={(item) => handleAddToCart(item, 1)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />
        <InfoPanels />
      </div>

      <Footer />

      {/* Floating Corner Widgets (WhatsApp, Left Search, Right AI Chatbot) */}
      <FloatingWidgets onOpenSearch={() => setIsSearchOpen(true)} />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <ItemModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onAddToCart={handleAddToCart}
      />

      <LocationModal
        isOpen={isLocationOpen}
        orderType={orderType}
        selectedLocation={selectedLocation}
        onSave={handleSaveLocation}
        onClose={() => setIsLocationOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectItem={(item) => setActiveItem(item)}
      />
    </main>
  )
}
