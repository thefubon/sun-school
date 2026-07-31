'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { motion, useReducedMotion, useSpring } from 'framer-motion'

interface FollowEyesProps {
  className?: string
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

function Eye({ mouse }: { mouse: { x: number; y: number } }) {
  const eyeRef = useRef<HTMLSpanElement>(null)
  const pupil = usePupilOffset(eyeRef, mouse)

  return (
    <span
      ref={eyeRef}
      className="relative inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-white"
    >
      <motion.span
        className="h-1.5 w-1.5 rounded-full bg-sun-dark"
        style={{ x: pupil.x, y: pupil.y }}
      />
    </span>
  )
}

export function FollowEyes({ className = '' }: FollowEyesProps) {
  const prefersReducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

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
      <span className={`inline-flex items-center gap-1 ${className}`} aria-hidden>
        <span className="h-3 w-3 rounded-full bg-white" />
        <span className="h-3 w-3 rounded-full bg-white" />
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center gap-1 ${className}`} aria-hidden>
      <Eye mouse={mouse} />
      <Eye mouse={mouse} />
    </span>
  )
}
