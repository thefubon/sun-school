import type { MetadataRoute } from 'next'
import { getSiteHost, getSiteUrl } from '@/data/seo'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl()

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Yandex',
        allow: '/',
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: getSiteHost(),
  }
}
