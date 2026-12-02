import type { MetadataRoute } from 'next'
import { absoluteUrl, getSiteUrl, pagesSeo, sitemapPaths } from '@/data/seo'

const pageByPath = Object.fromEntries(Object.values(pagesSeo).map((page) => [page.path, page]))

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return sitemapPaths.map((path) => {
    const page = pageByPath[path]
    const image = page && 'image' in page ? page.image : undefined

    return {
      url: `${siteUrl}${path === '/' ? '' : path}`,
      lastModified: new Date(),
      changeFrequency: path === '/' ? 'weekly' : 'monthly',
      priority: path === '/' ? 1 : path === '/programs' || path === '/contacts' ? 0.9 : 0.8,
      ...(image
        ? {
            images: [absoluteUrl(image)],
          }
        : {}),
    }
  })
}
