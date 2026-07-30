import type { MetadataRoute } from 'next'
import { getSiteUrl, sitemapPaths } from '@/data/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return sitemapPaths.map((path) => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/programs' || path === '/contacts' ? 0.9 : 0.8,
  }))
}
