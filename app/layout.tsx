import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Original Hot N Tasty Roll | Malir 15, Karachi',
  description:
    'Order Crispy Jumbo Rolls, BBQ, Broast, Zinger Burgers, Pizza, Karahi, Chinese & Deals from Original Hot N Tasty Roll, Shop #9 Malir 15, Muhabbat Nagar, Karachi. Call 0312-8456850.',
  icons: {
    icon: '/logo-circle.png'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-[#FFF6CC] text-gray-900 selection:bg-[#B80507] selection:text-[#FEBC01]">
        {children}
      </body>
    </html>
  )
}
