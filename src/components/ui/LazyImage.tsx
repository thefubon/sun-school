'use client'

import Image from 'next/image'
import { assetUrl } from '@/utils/assetUrl'

type LazyImageProps = {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
}

export function LazyImage({
  src,
  alt,
  className = '',
  imageClassName = 'object-cover',
  priority = false,
  fetchPriority,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: LazyImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={assetUrl(src)}
        alt={alt}
        fill
        priority={priority}
        fetchPriority={fetchPriority}
        sizes={sizes}
        className={imageClassName}
      />
    </div>
  )
}
