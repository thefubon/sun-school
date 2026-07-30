import Image from 'next/image'
import { assetUrl } from '@/utils/assetUrl'

interface LogoProps {
  variant?: 'default' | 'inverted'
  className?: string
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  return (
    <Image
      src={assetUrl('/assets/logo.png')}
      alt="Sun School"
      width={160}
      height={36}
      priority
      className={`h-7 w-auto object-contain object-left sm:h-8 md:h-9 ${
        variant === 'inverted' ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  )
}
