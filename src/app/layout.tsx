import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { PWAInstallPrompt } from '@/components/PWAInstallPrompt'
import { ErrorBoundary } from '@/components/ErrorBoundary'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ForesightLab - Strategic Foresight Platform',
  description: 'An integrated learning environment and strategic foresight platform for mastering Future Today Institute methodology',
  manifest: '/manifest.json',
  themeColor: '#2563eb',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ForesightLab',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'ForesightLab',
    title: 'ForesightLab - Strategic Foresight Platform',
    description: 'Master strategic foresight with integrated learning and practice platform',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ForesightLab - Strategic Foresight Platform',
    description: 'Master strategic foresight with integrated learning and practice platform',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ForesightLab" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ErrorBoundary>
          <Providers>
            <div className="min-h-screen bg-background">
              {children}
            </div>
            <PWAInstallPrompt />
          </Providers>
        </ErrorBoundary>
      </body>
    </html>
  )
}
