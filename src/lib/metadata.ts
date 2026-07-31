import type { Metadata } from 'next'
import { siteConfig, type PageSeo } from '@/data/seo'

export function createMetadata(page: PageSeo): Metadata {
  const image = page.image ?? siteConfig.ogImage

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords ?? siteConfig.keywords,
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
      canonical: page.path,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: page.type ?? 'website',
      images: [
        {
          url: image,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: siteConfig.twitterCard,
      title: page.title,
      description: page.description,
      images: [image],
    },
  }
}
