interface LogoProps {
  variant?: 'default' | 'inverted'
  className?: string
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  return (
    <img
      src="/assets/logo.png"
      alt="Sun School"
      className={`h-7 w-auto object-contain object-left sm:h-8 md:h-10 lg:h-11 xl:h-12 ${
        variant === 'inverted' ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  )
}
