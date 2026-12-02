import type { ImgHTMLAttributes } from 'react'
import dimensions from '@/data/image-sizes.json'
import { assetUrl } from '@/utils/assetUrl'

const images: Record<string, { width: number; height: number; widths: number[] }> = dimensions

export function SiteImage({ src, alt, sizes, ...props }: ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  alt: string
  sizes: string
}) {
  const { width, height, widths } = images[src]
  const srcSet = widths.map(w => {
    const file = w === width ? src : src.replace('.webp', `-${w}.webp`)
    return `${assetUrl(file)} ${w}w`
  }).join(', ')

  return <img src={assetUrl(src)} srcSet={srcSet} sizes={sizes} width={width} height={height}
    alt={alt} decoding="async" {...props} />
}
