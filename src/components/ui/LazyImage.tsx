import { SiteImage } from './SiteImage'

type LazyImageProps = {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes: string
}

export function LazyImage({ className = '', imageClassName = 'object-cover', loading = 'lazy', ...props }: LazyImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <SiteImage {...props} loading={loading} className={`absolute inset-0 h-full w-full ${imageClassName}`} />
    </div>
  )
}
