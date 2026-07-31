'use client'

import { TransitionLink } from '@/components/ui/TransitionLink'
import type { ReactNode } from 'react'
import { nbsp } from '@/utils/nbsp'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
}

const variants = {
  primary:
    'bg-sun-orange text-white hover:bg-[#e88a3d] shadow-xl shadow-foreground/5',
  secondary:
    'bg-sun-teal text-white hover:bg-[#6fa8a3] shadow-xl shadow-foreground/5',
  outline:
    'border-2 border-sun-teal text-sun-teal hover:bg-sun-teal-light bg-white',
}

export function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 fl-text-base/lg font-bold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0'

  const classes = `${base} ${variants[variant]} ${className}`
  const content = typeof children === 'string' ? nbsp(children) : children

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')

    if (isExternal) {
      return (
        <a href={href} className={classes} onClick={onClick}>
          {content}
        </a>
      )
    }

    return (
      <TransitionLink href={href} className={classes} onClick={onClick}>
        {content}
      </TransitionLink>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  )
}
