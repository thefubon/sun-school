'use client'

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'

interface OriginButtonSurfaceProps {
  rectangleColor: string
  circleColor: string
  textClassName?: string
  className?: string
  children: ReactNode
}

export function OriginButtonSurface({
  rectangleColor,
  circleColor,
  textClassName = '',
  className = '',
  children,
}: OriginButtonSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [maxDimension, setMaxDimension] = useState(800)
  const scale = useMotionValue(0)
  const smoothScale = useSpring(scale, { stiffness: 85, damping: 18, restDelta: 0.001 })
  const easedScale = useTransform(smoothScale, [0, 1], [0, 1], {
    ease: (value) => value * value,
  })

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const updateSize = () => {
      const rect = node.getBoundingClientRect()
      setMaxDimension(Math.max(rect.width, rect.height) * 2)
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const setCursorFromEvent = (event: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setCursorPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    })
  }

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    setCursorFromEvent(event)
    if (!prefersReducedMotion) scale.set(1)
  }

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    setCursorFromEvent(event)
    scale.set(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative inline-flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: rectangleColor }}
    >
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute z-0 rounded-full"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            width: maxDimension,
            height: maxDimension,
            backgroundColor: circleColor,
            scale: easedScale,
            x: '-50%',
            y: '-50%',
          }}
        />
      ) : null}
      <span
        className={`relative z-10 inline-flex items-center justify-center gap-2 font-[inherit] ${textClassName}`}
      >
        {children}
      </span>
    </div>
  )
}
