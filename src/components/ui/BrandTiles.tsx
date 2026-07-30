interface BrandTilesProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'soft'
}

const sizes = {
  sm: 'h-8 w-8 gap-1',
  md: 'h-12 w-12 gap-1',
  lg: 'h-16 w-16 gap-1.5',
}

const tileSizes = {
  sm: 'rounded-md',
  md: 'rounded-lg',
  lg: 'rounded-xl',
}

export function BrandTiles({
  className = '',
  size = 'md',
  variant = 'solid',
}: BrandTilesProps) {
  const opacity = variant === 'soft' ? '/70' : ''

  return (
    <div
      className={`grid grid-cols-2 ${sizes[size]} ${className}`}
      aria-hidden
    >
      <div className={`${tileSizes[size]} bg-sun-orange${opacity}`} />
      <div className={`${tileSizes[size]} bg-sun-teal${opacity}`} />
      <div className={`${tileSizes[size]} bg-sun-lavender${opacity}`} />
      <div className={`${tileSizes[size]} bg-sun-green${opacity}`} />
    </div>
  )
}

export function BrandStripe({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex h-1 w-full overflow-hidden ${className}`}
      aria-hidden
    >
      <span className="flex-1 bg-sun-orange" />
      <span className="flex-1 bg-sun-teal" />
      <span className="flex-1 bg-sun-lavender" />
      <span className="flex-1 bg-sun-green" />
    </div>
  )
}
