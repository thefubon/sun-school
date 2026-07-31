import type { Metadata } from 'next'
import { pageTitleWithSuffix, siteConfig, type PageSeo } from '@/data/seo'

export function createMetadata(page: PageSeo): Metadata {
  const image = page.image ?? siteConfig.ogImage
  const fullTitle = page.path === '/' ? page.title : pageTitleWithSuffix(page.title)

  return {
    title: page.path === '/' ? { absolute: page.title } : page.title,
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
      title: fullTitle,
      description: page.description,
      url: page.path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: page.type ?? 'website',
      images: [
        {
          url: image,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: siteConfig.twitterCard,
      title: fullTitle,
      description: page.description,
      images: [image],
    },
  }
}
