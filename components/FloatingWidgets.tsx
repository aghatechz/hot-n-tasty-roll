'use client'

import { useState } from 'react'
import { MessageSquare, X, Send, Sparkles } from 'lucide-react'

interface FloatingWidgetsProps {
  onOpenSearch: () => void
}

export default function FloatingWidgets({ onOpenSearch }: FloatingWidgetsProps) {
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    {
      sender: 'bot',
      text: 'Salam! Welcome to Hot N Tasty Roll. How can I assist with your order today?'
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
      let botReply =
        'Thank you for contacting Hot N Tasty Roll! For quick delivery or takeaway, call/WhatsApp us at 0312-8456850.'
      const lower = userText.toLowerCase()
      if (
        lower.includes('menu') ||
        lower.includes('deal') ||
        lower.includes('karahi') ||
        lower.includes('pizza') ||
        lower.includes('roll')
      ) {
        botReply =
          'Our Shapatar Special Jumbo Roll, Deals 01-26, Family BBQ Deals, Zingers, Broast & Chicken Karahi are ready hot & fresh!'
      } else if (lower.includes('delivery') || lower.includes('location') || lower.includes('address')) {
        botReply =
          'We are located at Shop #9, Malir 15, Muhabbat Nagar, Karachi (Only Branch). Home delivery available — call 0312-8456850!'
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])
    }, 600)
  }

  return (
    <>
      {/* Bottom-Left Floating WhatsApp Button */}
      <a
        href="https://wa.me/923128456850"
        target="_blank"
        rel="noreferrer"
        className="fixed left-4 sm:left-6 bottom-4 sm:bottom-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all cursor-pointer group"
        title="Order via WhatsApp (0312-8456850)"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-7 h-7 object-contain"
        />
      </a>

      {/* Bottom-Right Floating AI Assistant Chatbot Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#B80507] hover:bg-[#960405] text-[#FEBC01] ring-2 ring-[#FEBC01] flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
        title="AI Assistant Chat"
      >
        {chatOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* AI Assistant Floating Chat Window Popup */}
      {chatOpen && (
        <div className="fixed right-4 sm:right-6 bottom-20 sm:bottom-24 z-50 w-[calc(100vw-32px)] sm:w-96 bg-white rounded-3xl border border-[#FEBC01]/60 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 flex flex-col max-h-[480px]">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-[#960405] via-[#B80507] to-[#960405] text-white p-4 flex items-center justify-between border-b-2 border-[#FEBC01]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#FEBC01] text-[#1A0505] flex items-center justify-center">
                <Sparkles size={18} />
              </div>
              <div>
                <h4 className="font-serif italic text-lg font-bold leading-tight text-[#FEBC01]">Hot N Tasty Roll AI</h4>
                <p className="text-[10px] text-white/85 font-medium">Online | Instant Order Support</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-white/80 hover:text-[#FEBC01] p-1 rounded-full hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages List */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-[#FFFDF8] text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-[#B80507] text-white rounded-br-none shadow-sm'
                      : 'bg-white text-gray-800 border border-[#FEBC01]/50 rounded-bl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#FEBC01]/40 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about dishes, delivery..."
              className="flex-1 border border-[#FEBC01]/60 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#B80507]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#B80507] text-[#FEBC01] flex items-center justify-center hover:bg-[#960405] transition shrink-0 cursor-pointer"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
