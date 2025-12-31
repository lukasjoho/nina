import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DJ Nina - Hochzeiten, Beerdigungen & Events',
  description: 'Professionelle DJ-Services für jeden Anlass. Drum\'n\'Bass, Tropical House und Partyschlager.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}

