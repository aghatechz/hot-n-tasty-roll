import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          red: '#B80507',
          redDark: '#960405',
          yellow: '#FEBC01',
          yellowSoft: '#FFF8E1',
          cream: '#FFF6CC'
        },
        gold: '#FEBC01',
        crimson: '#B80507',
        ink: '#1A0606'
      }
    }
  },
  plugins: []
} satisfies Config
