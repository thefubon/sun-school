'use client'

import Image from 'next/image'
import { assetUrl } from '@/utils/assetUrl'

type LazyImageProps = {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
  /** 92 = near-lossless for photos; only downscale/format, minimal recompression. */
  quality?: number
}

export function LazyImage({
  src,
  alt,
  className = '',
  imageClassName = 'object-cover',
  priority = false,
  loading,
  fetchPriority,
  sizes = '(max-width: 768px) 100vw, 50vw',
  quality = 92,
}: LazyImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={assetUrl(src)}
        unoptimized={src.startsWith('/assets/images/restored/') || src.startsWith('/assets/images/team-portraits/') || undefined}
        alt={alt}
        fill
        priority={priority}
        loading={loading}
        fetchPriority={fetchPriority}
        sizes={sizes}
        quality={quality}
        className={imageClassName}
      />
    </div>
  )
}
