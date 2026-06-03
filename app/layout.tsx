import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Beratungs-Quiz | Strukturwerk',
  description: 'Teste dein unternehmerisches Denken mit praxisnahen Szenarien aus der Welt der Unternehmensberatung.',
  openGraph: {
    title: 'Beratungs-Quiz | Strukturwerk',
    description: 'Teste dein unternehmerisches Denken mit praxisnahen Szenarien.',
  },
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
