'use client'

import { useState } from 'react'
import { Clock, MapPin, Phone, X, ExternalLink } from 'lucide-react'

export default function Footer() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  return (
    <footer className="bg-[#1A0405] text-gray-300 pt-16 pb-12 relative overflow-hidden border-t-4 border-[#FEBC01] font-sans">
      {/* Upper Grid Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#FEBC01]/20">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white border-2 border-[#FEBC01] p-1 flex items-center justify-center shrink-0 overflow-hidden shadow">
              <img src="/logo-circle.png" alt="Hot N Tasty Roll" className="w-full h-full object-contain" />
            </div>
            <strong className="text-[#FEBC01] text-2xl font-serif italic tracking-wide">Hot N Tasty Roll</strong>
          </div>
          <p className="text-xs leading-relaxed text-gray-300">
            Sizzling rolls, rich Desi Karahis, succulent grills, and honest Pakistani flavours. Serving Karachi with pride.
          </p>
        </div>

        {/* Col 2: Hours */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-[#FEBC01] text-xs uppercase tracking-widest">Opening Hours</h4>
          <div className="flex items-center gap-2.5 text-xs text-gray-200">
            <Clock size={16} className="text-[#FEBC01]" />
            <span>Mon - Sun: 12:00 PM - 02:00 AM</span>
          </div>
        </div>

        {/* Col 3: Contact */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-[#FEBC01] text-xs uppercase tracking-widest">Contact &amp; Location</h4>
          <div className="flex items-center gap-2.5 text-xs text-gray-200">
            <Phone size={16} className="text-[#FEBC01]" />
            <a href="tel:+923128456850" className="hover:text-[#FEBC01] transition">
              0312-8456850
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-gray-200">
            <MapPin size={16} className="text-[#FEBC01] shrink-0" />
            <span>Shop #9, Malir 15, Muhabbat Nagar, Karachi (Only Branch)</span>
          </div>
        </div>

        {/* Col 4: Socials */}
        <div className="space-y-4">
          <h4 className="font-extrabold text-[#FEBC01] text-xs uppercase tracking-widest">Follow Us</h4>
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

      {/* Huge Modern Typographic HOT N TASTY ROLL Watermark */}
      <div className="py-8 text-center select-none overflow-hidden">
        <h2 className="font-serif italic text-4xl sm:text-6xl lg:text-8xl font-normal uppercase tracking-widest text-[#FEBC01]/20 leading-none transition-opacity hover:text-[#FEBC01]/35">
          HOT N TASTY ROLL
        </h2>
      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-300">
        <p>© 2026 Hot N Tasty Roll. All rights reserved.</p>

        {/* Powered by Orvex360 */}
        <a
          href="https://orvex360.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs text-gray-300 hover:text-[#FEBC01] transition-colors group"
          title="Visit Orvex360"
        >
          <span>Powered by</span>
          <span className="bg-white px-3 py-1 rounded-full border border-[#FEBC01]/50 shadow-sm group-hover:scale-105 group-hover:border-[#FEBC01] transition-all inline-flex items-center">
            <img
              src="/orvex.png"
              alt="Orvex360"
              className="h-4 sm:h-5 w-auto object-contain"
            />
          </span>
        </a>

        {/* Clean Text Developer Credit & Admin Link */}
        <div className="flex items-center gap-4">
          <a
            href="/admin"
            className="text-xs text-gray-400 hover:text-[#FEBC01] transition-colors font-semibold"
          >
            Admin Portal
          </a>
          <span className="text-gray-600">•</span>
          <button
            onClick={() => setIsPopupOpen(true)}
            className="group inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer py-1"
          >
            <span>Designed &amp; Developed by</span>
            <span className="font-bold text-white group-hover:text-[#FEBC01] transition-colors">Agha</span>
          </button>
        </div>
      </div>

      {/* Get In Touch Popup Modal with Flawless Official Brand SVGs */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div
            className="relative w-full max-w-sm bg-white rounded-[28px] p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200 border border-[#FEBC01]/50 font-sans max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B80507] block">
                  CONTACT DEVELOPER
                </span>
                <h3 className="font-serif italic text-2xl font-bold text-gray-900 leading-tight">
                  Get In Touch
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-400 font-serif italic">Agha</span>
                <button
                  onClick={() => setIsPopupOpen(false)}
                  className="p-1.5 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Popup Contact Links List */}
            <div className="space-y-2.5">
              {/* WhatsApp Official Solid Badge SVG Card */}
              <a
                href="https://wa.me/923306853209"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-emerald-300 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                      alt="WhatsApp"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-[#25D366] transition">
                      WhatsApp
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">+92 330 6853209</p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-gray-400 group-hover:text-[#25D366] transition" />
              </a>

              {/* LinkedIn Official SVG Card */}
              <a
                href="https://pk.linkedin.com/in/syed-irtiza-hussain-rizvi-668216402"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#0A66C2] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-[#0A66C2] transition">
                      LinkedIn
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">Syed Irtiza Hussain Rizvi</p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-gray-400 group-hover:text-[#0A66C2] transition" />
              </a>

              {/* GitHub Official SVG Card */}
              <a
                href="https://github.com/aghatechz"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-gray-400 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-gray-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-gray-900 transition">
                      GitHub
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">@aghatechz</p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-gray-400 group-hover:text-gray-900 transition" />
              </a>

              {/* Discord Official Blurple Mascot SVG Card */}
              <a
                href="https://discord.com/users/aghatechz"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-[#5865F2]/50 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#5865F2] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-[#5865F2] transition">
                      Discord
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">@aghatechz</p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-gray-400 group-hover:text-[#5865F2] transition" />
              </a>

              {/* Telegram Flawless Official Paper Plane SVG Card */}
              <a
                href="https://t.me/aghatechz"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl border border-gray-100 bg-[#f9fafb] hover:bg-[#f3f4f6] hover:border-[#24A1DE]/50 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#24A1DE] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.195 1.006.128.832.942z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 group-hover:text-[#24A1DE] transition">
                      Telegram
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">@aghatechz</p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-gray-400 group-hover:text-[#24A1DE] transition" />
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
