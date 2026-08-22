import type { Metadata } from 'next'
import { Playfair_Display, Lora, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display-loaded',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-body-loaded',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-accent-loaded',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MDHP | Portfolio',
  description:
    'Muhammad Daris Hafizh Permana — Web & Mobile Developer. Experienced in building responsive interfaces, mobile apps, and UI/UX design. React, Kotlin, Laravel, Figma.',
  keywords:
    'web developer, mobile developer, UI UX designer, frontend developer, React, Kotlin, Laravel, Figma, Flutter, portfolio',
  icons: {
    icon: '/images/3d-render-gray-backpack.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${lora.variable} ${cormorantGaramond.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
