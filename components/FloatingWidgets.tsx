'use client'

import { useState } from 'react'
import { MessageCircle, Search, ChevronUp, Bot, X, Send } from 'lucide-react'

interface FloatingWidgetsProps {
  onOpenSearch: () => void
}

export default function FloatingWidgets({ onOpenSearch }: FloatingWidgetsProps) {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Salam! Welcome to Pathan Restaurant. How can I help you order today?' }
  ])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return
    const userText = chatMessage
    setMessages((prev) => [...prev, { sender: 'user', text: userText }])
    setChatMessage('')

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Thanks for asking about "${userText}"! You can order our Special Karahi or Chapli Kebab directly from the menu.`
        }
      ])
    }, 800)
  }

  return (
    <>
      {/* Bottom Left Corner: Floating Quick Search / Chatbot Button (Matching Screenshot) */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={onOpenSearch}
          className="w-12 h-12 rounded-2xl bg-[#b89d75] hover:bg-[#a68b65] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
          title="Quick Search Dishes"
        >
          <Search size={22} />
        </button>
      </div>

      {/* Bottom Right Corner: WhatsApp Button + Scroll to Top / Chatbot Stack (Matching Screenshot) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/923390728426"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={26} className="fill-white stroke-[#25D366]" />
        </a>

        {/* Scroll To Top / Chatbot Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-12 h-12 rounded-2xl bg-[#b89d75] hover:bg-[#a68b65] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
          title="Pathan AI Assistant"
        >
          {isChatOpen ? <X size={22} /> : <Bot size={24} />}
        </button>
      </div>

      {/* Interactive AI Chatbot Popup Window */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-[#b89d75] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white">
                <Bot size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Pathan AI Assistant</h4>
                <p className="text-[11px] text-white/80">Online | Desi Food Helper</p>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Body */}
          <div className="p-4 h-64 overflow-y-auto space-y-3 bg-[#FAF6F0] text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-[#b89d75] text-white rounded-br-none'
                      : 'bg-white text-gray-800 shadow-xs border border-gray-100 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about dishes, prices, deals..."
              className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#b89d75]"
            />
            <button
              onClick={handleSendMessage}
              className="p-2.5 rounded-xl bg-[#b89d75] hover:bg-[#a68b65] text-white transition"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
