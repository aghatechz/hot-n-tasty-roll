'use client'

import { useState } from 'react'
import { MessageSquare, Search, ChevronUp, X, Send, Sparkles } from 'lucide-react'

interface FloatingWidgetsProps {
  onOpenSearch: () => void
}

export default function FloatingWidgets({ onOpenSearch }: FloatingWidgetsProps) {
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    {
      sender: 'bot',
      text: 'Salam! Welcome to Zaffron Restaurant. How can I assist with your order today?'
    }
  ])
  const [input, setInput] = useState('')

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userText = input
    setMessages((prev) => [...prev, { sender: 'user', text: userText }])
    setInput('')

    setTimeout(() => {
      let botReply = 'Thank you for contacting Zaffron! For quick orders, call us at +92 339 072-8426.'
      const lower = userText.toLowerCase()
      if (lower.includes('menu') || lower.includes('karahi') || lower.includes('biryani')) {
        botReply = 'Our Special Zaffron Mutton Ribs & Peshawari Chapli Kebabs are top favourites today!'
      } else if (lower.includes('delivery') || lower.includes('location') || lower.includes('time')) {
        botReply = 'We deliver across Akhtar Colony, DHA & Clifton in Karachi! Delivery takes ~35 minutes.'
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])
    }, 600)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Bottom-Left Quick Search Floating Button (Hidden on Mobile to avoid layout collision) */}
      <button
        onClick={onOpenSearch}
        className="hidden md:flex fixed left-6 bottom-6 z-40 w-12 h-12 rounded-2xl bg-[#b89d75] hover:bg-[#a68b65] text-white items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
        title="Quick Search"
      >
        <Search size={22} />
      </button>

      {/* Bottom-Right Stacked Floating Action Buttons (WhatsApp + Chatbot + Scroll-Top) */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-gray-200 text-gray-700 shadow-lg hover:bg-gray-100 flex items-center justify-center transition hover:scale-110 active:scale-95 cursor-pointer"
          title="Scroll to Top"
        >
          <ChevronUp size={20} />
        </button>

        {/* Floating WhatsApp Chat Button */}
        <a
          href="https://wa.me/923390728426"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all cursor-pointer group"
          title="Order via WhatsApp"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            className="w-7 h-7 object-contain"
          />
        </a>

        {/* AI Assistant Chatbot Trigger Button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#b89d75] hover:bg-[#a68b65] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer relative"
          title="AI Assistant Chat"
        >
          {chatOpen ? <X size={24} /> : <MessageSquare size={24} />}
          {!chatOpen && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
          )}
        </button>
      </div>

      {/* AI Assistant Floating Chat Window Popup */}
      {chatOpen && (
        <div className="fixed right-4 sm:right-6 bottom-20 sm:bottom-24 z-50 w-[calc(100vw-32px)] sm:w-96 bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 flex flex-col max-h-[480px]">
          {/* Chat Header */}
          <div className="bg-[#b89d75] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles size={18} />
              </div>
              <div>
                <h4 className="font-serif italic text-lg font-bold leading-tight">Zaffron AI Assistant</h4>
                <p className="text-[10px] text-white/80 font-medium">Online | Instant Order Support</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages List */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-[#FAF6F0]/50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-[#b89d75] text-white rounded-br-none shadow-sm'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about dishes, delivery..."
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#b89d75]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#b89d75] text-white flex items-center justify-center hover:bg-[#a68b65] transition shrink-0"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
