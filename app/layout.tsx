import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Silkscreen } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const silkscreen = Silkscreen({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-silkscreen',
  display: 'swap',
})

const title = 'Devoid — Customize the Descent. Survive the Depths.'
const description =
  'Devoid is a top-down pixel-art roguelike with deep narrative lore where players configure dungeon generation parameters before every run.'

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'Devoid',
  keywords: [
    'Devoid',
    'roguelike',
    'pixel art',
    'procedural generation',
    'dungeon crawler',
    'C#',
    'indie game',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: 'Devoid',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#070605',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${silkscreen.variable} bg-background`}>
      <body id="top" className="min-h-dvh bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
