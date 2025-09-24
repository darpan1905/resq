import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Fire Emergency Response - User App',
  description: 'Emergency fire reporting and response tracking system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Viewport meta for responsive behavior on mobile */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
          <div className="container max-w-screen-md px-4 sm:px-6 lg:px-8 mx-auto">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}
