'use client'

import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'

const DEFAULT_TRANSITION = { type: 'spring' as const, duration: 0.4, bounce: 0 }
const DEFAULT_STAGGER = 35
const DEFAULT_LINE_HEIGHT = 1

interface RollingTextProps {
  text: string
  className?: string
  isHovered?: boolean
  stagger?: number
  lineHeight?: number
  /** Color of the duplicate line revealed on hover (text-shadow). Defaults to currentColor. */
  revealColor?: string
}

export function RollingText({
  text,
  className = '',
  isHovered: isHoveredProp,
  stagger = DEFAULT_STAGGER,
  lineHeight = DEFAULT_LINE_HEIGHT,
  revealColor,
}: RollingTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [internalHovered, setInternalHovered] = useState(false)
  const reactId = useId()
  const scopeClass = `rolling-text-${reactId.replace(/:/g, '')}`

  const isHovered = isHoveredProp ?? internalHovered
  const managesOwnHover = isHoveredProp === undefined

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>
  }

  const lineHeightEm = `${lineHeight}em`
  const yOffset = `-${lineHeightEm}`
  const baseDuration = DEFAULT_TRANSITION.duration
  const staggerFactor = stagger / 100

  return (
    <span
      className={`${scopeClass} inline-flex max-w-full items-center leading-none ${className}`}
      onMouseEnter={managesOwnHover ? () => setInternalHovered(true) : undefined}
      onMouseLeave={managesOwnHover ? () => setInternalHovered(false) : undefined}
    >
      {[...text].map((char, index) => {
        const delay =
          text.length > 0 ? (baseDuration / text.length) * index * staggerFactor : 0

        return (
          <span
            key={`${char}-${index}`}
            className="inline-flex shrink-0 items-center overflow-hidden leading-none"
            style={{ height: lineHeightEm }}
          >
            <motion.span
              className="inline-block whitespace-pre font-[inherit] leading-[inherit] tracking-[inherit] [backface-visibility:hidden]"
              style={{
                textShadow: `0 ${lineHeightEm} 0 ${revealColor ?? 'currentColor'}`,
              }}
              initial={{ y: '0%' }}
              animate={{ y: isHovered ? yOffset : '0%' }}
              transition={{ ...DEFAULT_TRANSITION, delay }}
            >
              {char === ' ' ? '\u00a0' : char}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
