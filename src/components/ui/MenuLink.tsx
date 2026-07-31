'use client'

import { useState, type ComponentProps, type ReactNode } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { RollingText } from '@/components/ui/RollingText'

type MenuLinkProps = ComponentProps<typeof TransitionLink> & {
  children: ReactNode
  active?: boolean
  variant?: 'desktop' | 'mobile'
}

function linkLabel(children: ReactNode) {
  return typeof children === 'string' ? children : String(children)
}

export function MenuLink({
  children,
  className = '',
  active = false,
  variant = 'desktop',
  ...props
}: MenuLinkProps) {
  const [hovered, setHovered] = useState(false)
  const label = linkLabel(children)

  if (variant === 'mobile') {
    return (
      <TransitionLink
        {...props}
        className={`group relative inline-flex items-center rounded-2xl px-4 py-3 text-body font-semibold leading-none transition-transform active:scale-[0.98] max-sm:text-caption ${
          active ? 'bg-sun-teal-light text-sun-teal-dark' : 'text-sun-muted hover:bg-gray-100'
        } ${className}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <RollingText text={label} isHovered={hovered} stagger={25} />
      </TransitionLink>
    )
  }

  return (
    <TransitionLink
      {...props}
      className={`group relative inline-flex h-9 items-center justify-center rounded-[18px] px-4 text-body font-semibold leading-none transition-[background-color,transform] duration-200 active:scale-[0.95] ${
        active ? 'bg-sun-teal-light text-sun-teal-dark' : 'text-sun-muted hover:bg-gray-100'
      } ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <RollingText text={label} isHovered={hovered} />
    </TransitionLink>
  )
}
