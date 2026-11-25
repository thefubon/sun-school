import type { Metadata, Viewport } from 'next'
import { Nunito } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { PageTransitionProvider } from '@/components/layout/PageTransitionProvider'
import { YandexMetrica } from '@/components/analytics/YandexMetrica'
import { PwaRegister } from '@/components/PwaRegister'
import { getSiteUrl, siteConfig } from '@/data/seo'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-nunito',
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.defaultTitle,
    template: `%s | ${siteConfig.titleSuffix}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    types: {
      'application/xml': [{ url: '/sitemap.xml', title: 'Sitemap' }],
    },
  },
  openGraph: {
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'website',
    images: [{ url: siteConfig.ogImage, alt: siteConfig.defaultTitle }],
  },
  twitter: {
    card: siteConfig.twitterCard,
  },
  applicationName: siteConfig.name,
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: 'default',
  },
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png', sizes: '128x128' }],
    apple: [{ url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' }],
  },
  verification: {
    yandex: 'c1dd2bbbe5f43c03',
  },
}

export const viewport: Viewport = {
  themeColor: '#81b8b3',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body className={`${nunito.className} antialiased`}>
        <YandexMetrica />
        <PwaRegister />
        <PageTransitionProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 overflow-x-hidden pt-14 xl:pt-0">{children}</main>
            <Footer />
          </div>
        </PageTransitionProvider>
      </body>
    </html>
  )
}
