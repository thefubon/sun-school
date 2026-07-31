import { assetUrl } from '@/utils/assetUrl'

interface LogoProps {
  variant?: 'default' | 'inverted'
  className?: string
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  const variantClass = variant === 'inverted' ? 'brightness-0 invert' : ''

  return (
    <img
      src={assetUrl('/assets/logo.svg')}
      alt="Sun School"
      width={139}
      height={38}
      fetchPriority="high"
      decoding="async"
      className={`aspect-[139/38] h-8 w-auto max-w-none shrink-0 object-contain object-left md:h-9 ${variantClass} ${className}`}
    />
  )
}
