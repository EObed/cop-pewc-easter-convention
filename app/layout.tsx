import type { Metadata } from 'next'
import { Geologica } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geologica = Geologica({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Easter Convention',
  description: 'Church Of Pentecost-Achimota Area-Ofankor Zone Easter Convention',
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon.ico',
        apple: '/favicon.ico',
    },
}

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode
}>) {
  return (
      <html lang="en">
      <body className={`${geologica.className} antialiased`}>
      {children}
      <Analytics />
      </body>
      </html>
  )
}