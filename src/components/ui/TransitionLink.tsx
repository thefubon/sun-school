'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps, MouseEvent } from 'react'
import { usePageTransition } from '@/components/layout/PageTransitionProvider'

type TransitionLinkProps = ComponentProps<typeof Link>

function getHrefString(href: TransitionLinkProps['href']) {
  if (typeof href === 'string') return href
  if (typeof href.pathname === 'string') return href.pathname
  return '/'
}

function isModifiedClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0
}

function isStaticFileHref(href: string) {
  const path = href.split(/[?#]/)[0] ?? ''
  return /\.[a-z0-9]{2,5}$/i.test(path)
}

export function TransitionLink({ href, onClick, ...props }: TransitionLinkProps) {
  const pathname = usePathname()
  const { navigate } = usePageTransition()
  const hrefString = getHrefString(href)
  const isExternal =
    hrefString.startsWith('http') ||
    hrefString.startsWith('tel:') ||
    hrefString.startsWith('mailto:')

  if (isExternal || isStaticFileHref(hrefString)) {
    return <a href={hrefString} {...props} onClick={onClick} />
  }

  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || isModifiedClick(event)) return

        const targetPath = hrefString.replace(/\/$/, '') || '/'
        const currentPath = pathname.replace(/\/$/, '') || '/'

        if (targetPath === currentPath) {
          event.preventDefault()
          return
        }

        event.preventDefault()
        navigate(hrefString)
      }}
    />
  )
}
