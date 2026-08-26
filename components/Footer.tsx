'use client'

import { useState } from 'react'
import { Clock, MapPin, Phone, X, ExternalLink, MessageCircle, Linkedin } from 'lucide-react'

export default function Footer() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  return (
    <footer className="bg-black text-gray-400 pt-16 pb-12 relative overflow-hidden border-t border-gray-800 font-sans">
      {/* Upper Grid Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800/80">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <strong className="text-white text-3xl font-serif italic tracking-wide">Zaffron</strong>
          </div>
          <p className="text-xs leading-relaxed text-gray-400">
            Authentic Desi cuisine crafted with rich spices, succulent grills, and honest Pakistani flavours. Serving Karachi with pride.
          </p>
        </div>

        {/* Col 2: Hours */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-white text-xs uppercase tracking-widest">Opening Hours</h4>
          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <Clock size={16} className="text-[#b89d75]" />
            <span>Mon - Sun: 12:00 PM - 02:00 AM</span>
          </div>
          <p className="text-xs text-emerald-400 font-semibold pt-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Kitchen Open for Delivery & Takeaway
          </p>
        </div>

        {/* Col 3: Contact */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-white text-xs uppercase tracking-widest">Contact & Location</h4>
          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <Phone size={16} className="text-[#b89d75]" />
            <a href="tel:+923390728426" className="hover:text-white transition">
              +92 (339) 072-8426
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-gray-300">
            <MapPin size={16} className="text-[#b89d75]" />
            <span>Akhtar Colony, DHA & Clifton, Karachi</span>
          </div>
        </div>

        {/* Col 4: Socials (Exact Match with User Screenshot) */}
        <div className="space-y-4">
          <h4 className="font-extrabold text-white text-xs uppercase tracking-widest">Follow Us</h4>
          <div className="flex gap-4 items-center">
            {/* Official Facebook Blue Circle SVG */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition-transform inline-block"
              title="Follow on Facebook"
            >
              <svg className="w-9 h-9 sm:w-10 sm:h-10" viewBox="0 0 36 36" fill="none">
                <path fill="#1877F2" d="M36 18C36 8.059 27.941 0 18 0S0 8.059 0 18c0 8.986 6.589 16.435 15.188 17.78V23.203h-4.346V18h4.346v-3.961c0-4.29 2.556-6.66 6.466-6.66 1.873 0 3.832.334 3.832.334v4.213h-2.159c-2.126 0-2.79 1.319-2.79 2.673V18h4.748l-.759 5.203h-3.989v12.577C29.411 34.435 36 26.986 36 18z" />
              </svg>
            </a>

            {/* Official Instagram Pink-Red Camera Outline SVG */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition-transform inline-block"
              title="Follow on Instagram"
            >
              <svg className="w-9 h-9 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="6" ry="6" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Huge Modern Typographic ZAFFRON Watermark */}
      <div className="py-8 text-center select-none overflow-hidden">
        <h2 className="font-serif italic text-6xl sm:text-8xl lg:text-[130px] font-normal uppercase tracking-widest text-[#b89d75]/15 leading-none transition-opacity hover:text-[#b89d75]/25">
          ZAFFRON
        </h2>
      </div>

      {/* Footer Bottom Bar with "Designed & Developed by Agha" Pill */}
      <div className="max-w-7xl mx-auto px-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>© 2026 Zaffron Restaurant. All rights reserved.</p>

        {/* Developer Credit Pill Button */}
        <button
          onClick={() => setIsPopupOpen(true)}
          className="group inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full border border-gray-700 bg-gray-900/90 hover:bg-black text-gray-200 hover:border-[#b89d75] shadow-lg transition-all duration-300 cursor-pointer"
        >
          <span className="text-gray-300 font-medium">Designed & Developed by</span>
          <span className="font-black text-white group-hover:text-[#b89d75] transition-colors">Agha</span>
        </button>
      </div>

      {/* Get In Touch Popup Modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div
            className="relative w-full max-w-sm bg-white rounded-[28px] p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200 border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                <span className="font-extrabold text-xs tracking-wider uppercase text-gray-700">
                  GET IN TOUCH
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-400">Agha</span>
                <button
                  onClick={() => setIsPopupOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Popup Contact Links */}
            <div className="space-y-3">
              {/* WhatsApp Card */}
              <a
                href="https://wa.me/923306853209"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-emerald-300 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                    <MessageCircle size={22} className="fill-emerald-600 stroke-none" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-emerald-600 transition">
                      WhatsApp
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">+92 330 6853209</p>
                  </div>
                </div>
                <ExternalLink size={18} className="text-gray-400 group-hover:text-emerald-600 transition" />
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
                    <Linkedin size={22} className="fill-blue-600 stroke-none" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-blue-600 transition">
                      LinkedIn
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">Connect Profile</p>
                  </div>
                </div>
                <ExternalLink size={18} className="text-gray-400 group-hover:text-blue-600 transition" />
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
