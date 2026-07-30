import { useEffect } from 'react'
import { siteConfig, type PageSeo, absoluteUrl } from '../../data/seo'

interface PageMetaProps extends PageSeo {
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

const managedAttr = 'data-seo-managed'

function upsertMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  if (!content) return

  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"][${managedAttr}]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    element.setAttribute(managedAttr, 'true')
    document.head.appendChild(element)
  }

  element.content = content
}

function upsertLink(rel: string, href: string) {
  if (!href) return

  let element = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"][${managedAttr}]`,
  )

  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    element.setAttribute(managedAttr, 'true')
    document.head.appendChild(element)
  }

  element.href = href
}

function upsertJsonLd(jsonLd: PageMetaProps['jsonLd']) {
  const existing = document.head.querySelector(`script[type="application/ld+json"][${managedAttr}]`)
  existing?.remove()

  if (!jsonLd) return

  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.setAttribute(managedAttr, 'true')
  script.textContent = JSON.stringify(jsonLd)
  document.head.appendChild(script)
}

export function PageMeta({
  title,
  description,
  path,
  keywords,
  image = siteConfig.ogImage,
  type = 'website',
  jsonLd,
}: PageMetaProps) {
  useEffect(() => {
    const canonicalUrl = absoluteUrl(path)
    const imageUrl = absoluteUrl(image)
    const keywordContent = keywords?.join(', ') ?? siteConfig.keywords.join(', ')

    document.title = title
    document.documentElement.lang = siteConfig.language

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'keywords', keywordContent)
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large')
    upsertMeta('name', 'author', siteConfig.name)
    upsertMeta('name', 'theme-color', '#2a9d8f')

    upsertMeta('property', 'og:site_name', siteConfig.name)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:locale', siteConfig.locale)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:alt', title)

    upsertMeta('name', 'twitter:card', siteConfig.twitterCard)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)

    upsertLink('canonical', canonicalUrl)
    upsertJsonLd(jsonLd)
  }, [title, description, path, image, type, keywords, jsonLd])

  return null
}
