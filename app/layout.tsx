import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CookieBanner } from '@/components/cookie-banner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Canada Skating — The Art of Ice',
    template: '%s | Canada Skating',
  },
  description:
    'Explore the world of figure skating in Canada — its history, techniques, culture, and beauty. A comprehensive educational guide to skating on ice.',
  keywords: [
    'figure skating',
    'Canada',
    'ice skating',
    'speed skating',
    'skating techniques',
    'skating history',
    'ice sports',
    'winter sports',
    'recreational skating',
  ],
  authors: [{ name: 'Canada Skating' }],
  creator: 'Canada Skating',
  metadataBase: new URL('https://canadaskating.com'),
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://canadaskating.com',
    title: 'Canada Skating — The Art of Ice',
    description:
      'Explore the world of figure skating in Canada — its history, techniques, culture, and beauty.',
    siteName: 'Canada Skating',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canada Skating — The Art of Ice',
    description:
      'Explore the world of figure skating in Canada — its history, techniques, culture, and beauty.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#07101f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-CA" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  )
}
