'use client'

import { useEffect, useRef, useState } from 'react'

type LazyImageProps = {
  src: string
  alt: string
  className?: string
}

export function LazyImage({ src, alt, className = '' }: LazyImageProps) {
  const ref = useRef<HTMLImageElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <img
      ref={ref}
      src={shouldLoad ? src : undefined}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  )
}
