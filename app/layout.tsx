import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import CosmicBadge from '@/components/CosmicBadge'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Artisan Coffee Experience | Premium Coffee Café',
  description: 'Experience world-class coffee crafted with passion and precision. Immersive 3D animations and cinematic design.',
  keywords: 'coffee, café, espresso, specialty coffee, artisan coffee',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string
  
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script src="/dashboard-console-capture.js"></script>
      </head>
      <body>
        <Navigation />
        <main>{children}</main>
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}