'use client'

import { useState } from 'react'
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
import { items, branches } from '@/data/menuData'
import { Item, CartItem } from '@/types'

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [selectedLocation, setSelectedLocation] = useState('DHA Phase 1, Karachi')
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery')
  const [isLocationOpen, setIsLocationOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const totalCartItemsCount = cart.reduce((total, item) => total + item.quantity, 0)

  const handleAddToCart = (itemToAdd: Item, quantity: number = 1, instructions: string = '') => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((i) => i.item.id === itemToAdd.id)
      if (existingIndex > -1) {
        const updated = [...prevCart]
        updated[existingIndex].quantity += quantity
        if (instructions) updated[existingIndex].instructions = instructions
        return updated
      }
      return [...prevCart, { item: itemToAdd, quantity, instructions }]
    })
  }

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((i) => i.item.id !== itemId))
    } else {
      setCart((prev) =>
        prev.map((i) => (i.item.id === itemId ? { ...i, quantity: newQuantity } : i))
      )
    }
  }

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId))
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fffdfb] font-sans antialiased text-gray-900 selection:bg-[#b89d75] selection:text-white">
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
        {/* Dark Hero Food Slider Banner */}
        <Hero />

        {/* Category Navigation Strip & Dynamic Menu Grid */}
        <MenuSections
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

      {/* Floating WhatsApp, Chatbot & Search Widgets */}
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
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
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
        items={items}
        onSelectItem={(item) => {
          setIsSearchOpen(false)
          setSelectedItem(item)
        }}
      />
    </div>
  )
}
