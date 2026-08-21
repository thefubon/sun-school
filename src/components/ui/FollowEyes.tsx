'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { motion, useReducedMotion, useSpring } from 'framer-motion'

const eyeSizes = {
  sm: {
    wrap: 'gap-1',
    eye: 'h-3 w-3',
    pupil: 'h-1.5 w-1.5',
    maxOffset: 3,
  },
  lg: {
    wrap: 'gap-2.5',
    eye: 'h-6 w-6 md:h-7 md:w-7',
    pupil: 'h-3 w-3 md:h-3.5 md:w-3.5',
    maxOffset: 6,
  },
} as const

type EyeSize = keyof typeof eyeSizes

interface FollowEyesProps {
  className?: string
  size?: EyeSize
}

function usePupilOffset(
  eyeRef: RefObject<HTMLSpanElement | null>,
  mouse: { x: number; y: number },
  maxOffset = 3,
) {
  const x = useSpring(0, { stiffness: 420, damping: 26, mass: 0.2 })
  const y = useSpring(0, { stiffness: 420, damping: 26, mass: 0.2 })

  useEffect(() => {
    const eye = eyeRef.current
    if (!eye) return

    const rect = eye.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const dx = mouse.x - centerX
    const dy = mouse.y - centerY
    const angle = Math.atan2(dy, dx)
    const distance = Math.min(maxOffset, Math.hypot(dx, dy) * 0.12)

    x.set(Math.cos(angle) * distance)
    y.set(Math.sin(angle) * distance)
  }, [eyeRef, maxOffset, mouse.x, mouse.y])

  return { x, y }
}

function Eye({
  mouse,
  size,
}: {
  mouse: { x: number; y: number }
  size: EyeSize
}) {
  const eyeRef = useRef<HTMLSpanElement>(null)
  const sizing = eyeSizes[size]
  const pupil = usePupilOffset(eyeRef, mouse, sizing.maxOffset)

  return (
    <span
      ref={eyeRef}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-white ${sizing.eye}`}
    >
      <motion.span
        className={`rounded-full bg-sun-dark ${sizing.pupil}`}
        style={{ x: pupil.x, y: pupil.y }}
      />
    </span>
  )
}

export function FollowEyes({ className = '', size = 'sm' }: FollowEyesProps) {
  const prefersReducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const sizing = eyeSizes[size]

  useEffect(() => {
    setEnabled(window.matchMedia('(pointer: fine)').matches)
  }, [])

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return

    const onMove = (event: PointerEvent) => {
      setMouse({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, prefersReducedMotion])

  if (prefersReducedMotion || !enabled) {
    return (
      <span className={`inline-flex items-center ${sizing.wrap} ${className}`} aria-hidden>
        <span className={`rounded-full bg-white ${sizing.eye}`} />
        <span className={`rounded-full bg-white ${sizing.eye}`} />
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center ${sizing.wrap} ${className}`} aria-hidden>
      <Eye mouse={mouse} size={size} />
      <Eye mouse={mouse} size={size} />
    </span>
  )
}
