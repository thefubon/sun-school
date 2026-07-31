import Image from 'next/image'
import { assetUrl } from '@/utils/assetUrl'

interface LogoProps {
  variant?: 'default' | 'inverted'
  className?: string
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  const variantClass = variant === 'inverted' ? 'brightness-0 invert' : ''

  return (
    <>
      <Image
        src={assetUrl('/assets/logo-mobile.png')}
        alt="Sun School"
        width={139}
        height={38}
        priority
        className={`h-8 w-auto object-contain object-left md:hidden ${variantClass} ${className}`}
      />
      <Image
        src={assetUrl('/assets/logo.png')}
        alt="Sun School"
        width={160}
        height={36}
        priority
        className={`hidden h-7 w-auto object-contain object-left sm:h-8 md:block md:h-9 ${variantClass} ${className}`}
      />
    </>
  )
}
