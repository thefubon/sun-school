'use client'

import { TransitionLink } from '@/components/ui/TransitionLink'
import { OriginButtonSurface } from '@/components/ui/OriginButtonSurface'
import type { ReactNode } from 'react'
import { nbsp } from '@/utils/nbsp'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'soft-teal' | 'soft-orange' | 'ghost'
  size?: 'default' | 'compact' | 'header' | 'icon'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  'aria-label'?: string
  'aria-expanded'?: boolean
}

const sizeStyles = {
  default: {
    wrapper: 'h-14 min-h-[56px]',
    surface: 'px-7 text-button font-bold',
  },
  compact: {
    wrapper: 'h-9 min-h-9',
    surface: 'px-4 text-caption font-bold',
  },
  header: {
    wrapper: 'h-10 min-h-10 lg:h-12',
    surface: 'px-4 text-body font-extrabold leading-snug tracking-tight lg:px-5 lg:text-[17px]',
  },
  icon: {
    wrapper: 'h-14 min-h-[56px] min-w-[56px] w-14',
    surface: 'px-0',
  },
} as const

const variants = {
  primary: {
    rectangle: 'var(--color-brand-orange)',
    circle: '#f8af83',
    text: 'text-sun-dark',
  },
  secondary: {
    rectangle: 'var(--color-brand-mint)',
    circle: '#83d99c',
    text: 'text-sun-dark',
  },
  outline: {
    rectangle: '#ffffff',
    circle: 'var(--color-brand-mint)',
    text: 'text-sun-teal-dark transition-colors group-hover:text-sun-dark',
    border: 'border-2 border-sun-teal',
  },
  white: {
    rectangle: '#ffffff',
    circle: 'var(--color-brand-mint)',
    text: 'text-sun-teal-dark transition-colors group-hover:text-sun-dark',
    border: 'border border-sun-teal/20',
  },
  'soft-teal': {
    rectangle: '#e2f7e6',
    circle: '#83d99c',
    text: 'text-sun-teal-dark transition-colors group-hover:text-sun-dark',
  },
  'soft-orange': {
    rectangle: '#ffebdc',
    circle: '#f8af83',
    text: 'text-sun-dark transition-colors group-hover:text-sun-dark',
  },
  ghost: {
    rectangle: '#ffffff',
    circle: '#e2f7e6',
    text: 'text-sun-dark',
    border: 'border border-gray-200',
  },
} as const

const wrapperBase = 'inline-flex shrink-0 rounded-full'

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'default',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
  'aria-expanded': ariaExpanded,
}: ButtonProps) {
  const palette = variants[variant]
  const borderClass = 'border' in palette ? palette.border : ''
  const sizing = sizeStyles[size]
  const surfaceClass = `rounded-full ${sizing.surface} ${borderClass} ${className}`
  const wrapperClass = `${wrapperBase} ${sizing.wrapper}`
  const content = typeof children === 'string' ? nbsp(children) : children

  const surface = (
    <OriginButtonSurface
      rectangleColor={palette.rectangle}
      circleColor={palette.circle}
      textClassName={palette.text}
      className={surfaceClass}
    >
      {content}
    </OriginButtonSurface>
  )

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')
    const isStaticFile = /\.[a-z0-9]{2,5}$/i.test(href.split(/[?#]/)[0] ?? '')

    if (isExternal || isStaticFile) {
      const openInNewTab = href.startsWith('http') || isStaticFile
      return (
        <a
          href={href}
          className={wrapperClass}
          onClick={onClick}
          aria-label={ariaLabel}
          {...(openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {surface}
        </a>
      )
    }

    return (
      <TransitionLink
        href={href}
        className={wrapperClass}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {surface}
      </TransitionLink>
    )
  }

  return (
    <button
      type={type}
      className={`${wrapperClass} disabled:pointer-events-none disabled:opacity-50`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
    >
      {surface}
    </button>
  )
}
