import type { ReactNode } from 'react'
import { nbsp } from '../../utils/nbsp'

const colorMap = {
  teal: 'text-sun-teal',
  orange: 'text-sun-orange',
  lavender: 'text-sun-lavender',
  green: 'text-sun-green',
}

interface SectionTitleProps {
  badge?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  accent?: keyof typeof colorMap
  headingLevel?: 'h1' | 'h2'
  fullWidth?: boolean
}

export function SectionTitle({
  badge,
  title,
  subtitle,
  align = 'center',
  accent = 'teal',
  headingLevel = 'h2',
  fullWidth = false,
}: SectionTitleProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const widthClass = fullWidth ? 'max-w-none' : 'max-w-3xl'
  const Heading = headingLevel

  return (
    <div className={`mb-6 ${widthClass} md:mb-10 lg:mb-12 ${alignClass}`}>
      {badge && (
        <span
          className={`mb-3 inline-block rounded-full px-4 py-1.5 text-caption sm:text-body font-semibold ${colorMap[accent]}`}
          style={{
            backgroundColor:
              accent === 'teal'
                ? '#e8f4f3'
                : accent === 'orange'
                  ? '#fef3e8'
                  : accent === 'lavender'
                    ? '#f0ebf5'
                    : '#f4f8e8',
          }}
        >
          {nbsp(badge)}
        </span>
      )}
      <Heading className="text-balance text-h2 font-extrabold leading-snug tracking-tight text-sun-dark">
        {nbsp(title)}
      </Heading>
      {subtitle && (
        <p className="mt-2 text-lead leading-relaxed text-sun-muted md:mt-4">{nbsp(subtitle)}</p>
      )}
    </div>
  )
}

export function InfoCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-3xl border border-gray-100 bg-white p-7 shadow-xl shadow-foreground/5 transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  )
}

const bgColorMap = {
  teal: 'bg-sun-teal-light text-sun-teal',
  orange: 'bg-sun-orange-light text-sun-orange',
  lavender: 'bg-sun-lavender-light text-sun-lavender',
  green: 'bg-sun-green-light text-sun-green',
}

export function IconBubble({
  color,
  children,
}: {
  color: keyof typeof bgColorMap
  children: ReactNode
}) {
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${bgColorMap[color]}`}
    >
      {children}
    </div>
  )
}
