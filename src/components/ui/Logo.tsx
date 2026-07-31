import Image from 'next/image'
import { assetUrl } from '@/utils/assetUrl'

interface LogoProps {
  variant?: 'default' | 'inverted'
  className?: string
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  const variantClass = variant === 'inverted' ? 'brightness-0 invert' : ''

  return (
    <Image
      src={assetUrl('/assets/logo.svg')}
      alt="Sun School"
      width={139}
      height={38}
      priority
      className={`h-8 w-auto object-contain object-left md:h-9 ${variantClass} ${className}`}
    />
  )
}
