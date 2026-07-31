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
        className={`group relative inline-flex items-center rounded-2xl px-4 py-3 text-body font-extrabold leading-snug tracking-tight max-sm:text-caption ${
          active ? 'bg-sun-teal-light text-sun-teal-dark' : 'text-sun-muted'
        } ${className}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <RollingText
          text={label}
          isHovered={hovered}
          stagger={25}
          className="font-extrabold leading-snug tracking-tight"
          revealColor={active ? undefined : 'var(--color-sun-orange)'}
        />
      </TransitionLink>
    )
  }

  return (
    <TransitionLink
      {...props}
      className={`group relative inline-flex h-9 items-center justify-center rounded-[18px] px-4 text-body font-extrabold leading-snug tracking-tight ${
        active ? 'bg-sun-teal-light text-sun-teal-dark' : 'text-sun-muted'
      } ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <RollingText
        text={label}
        isHovered={hovered}
        className="font-extrabold leading-snug tracking-tight"
        revealColor={active ? undefined : 'var(--color-sun-orange)'}
      />
    </TransitionLink>
  )
}
