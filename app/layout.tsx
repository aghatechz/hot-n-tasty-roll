import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zaffron | Fine Dining & Authentic Desi Cuisine',
  description: 'Experience premium Desi Karahis, Ribs, Handi & BBQ at Zaffron Restaurant Karachi.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-[#f8f6f0] text-gray-900 selection:bg-[#b89d75] selection:text-white">
        {children}
      </body>
    </html>
  )
}
