'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'

type TransitionPhase = 'idle' | 'cover' | 'reveal'

interface PageTransitionContextValue {
  navigate: (href: string) => void
}

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null)

/** Soft hero palette — light tints from Sun School brand (matches HeroBackground) */
const curtainColors = ['#e8f4f3', '#f4f8e8', '#fef3e8', '#f0ebf5', '#fffbf5'] as const

const CURTAIN_EASE = [1, 0, 0.56, 1] as [number, number, number, number]
const PANEL_DURATION = 0.38
const STEP_GAP_MS = 100

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

function panelExpanded(step: number, index: number) {
  if (step >= 3) return true
  if (step >= 2 && index >= 1 && index <= 3) return true
  if (step >= 1 && index === 2) return true
  return false
}

function panelScale(phase: 'cover' | 'reveal', step: number, index: number) {
  const expanded = panelExpanded(step, index)
  return phase === 'cover' ? (expanded ? 1 : 0) : expanded ? 0 : 1
}

export function usePageTransition() {
  const context = useContext(PageTransitionContext)
  if (!context) {
    throw new Error('usePageTransition must be used within PageTransitionProvider')
  }
  return context
}

function CurtainPanel({
  index,
  color,
  phase,
  step,
}: {
  index: number
  color: string
  phase: 'cover' | 'reveal'
  step: number
}) {
  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 -top-5"
      style={{
        left: `${index * 20}%`,
        width: '20%',
        backgroundColor: color,
        transformOrigin: 'bottom center',
      }}
      initial={false}
      animate={{ scaleY: panelScale(phase, step, index) }}
      transition={{ duration: PANEL_DURATION, ease: CURTAIN_EASE }}
    />
  )
}

function CurtainOverlay({
  phase,
  step,
}: {
  phase: 'cover' | 'reveal'
  step: number
}) {
  return (
    <div className="fixed inset-0 z-100 overflow-hidden">
      {curtainColors.map((color, index) => (
        <CurtainPanel key={color} index={index} color={color} phase={phase} step={step} />
      ))}
    </div>
  )
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<TransitionPhase>('idle')
  const [step, setStep] = useState(0)
  const pendingHref = useRef<string | null>(null)
  const isAnimating = useRef(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  useEffect(() => {
    scrollToTop()
  }, [pathname])

  useEffect(() => {
    if (phase === 'idle') return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'idle') {
      isAnimating.current = false
      setStep(0)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'cover' && phase !== 'reveal') return

    let cancelled = false

    const after = (fn: () => void, delayMs: number) => {
      timers.current.push(
        setTimeout(() => {
          if (!cancelled) fn()
        }, delayMs),
      )
    }

    setStep(1)
    after(() => setStep(2), STEP_GAP_MS)
    after(() => setStep(3), STEP_GAP_MS * 2)

    if (phase === 'cover') {
      after(() => {
        scrollToTop()
        if (pendingHref.current) {
          router.push(pendingHref.current)
          pendingHref.current = null
        }
        setPhase('reveal')
      }, STEP_GAP_MS * 2 + PANEL_DURATION * 1000)
    } else {
      after(() => setPhase('idle'), STEP_GAP_MS * 2 + PANEL_DURATION * 1000)
    }

    return () => {
      cancelled = true
      clearTimers()
    }
  }, [phase, router, clearTimers])

  const navigate = useCallback(
    (href: string) => {
      if (isAnimating.current) return

      if (prefersReducedMotion) {
        scrollToTop()
        router.push(href)
        return
      }

      isAnimating.current = true
      clearTimers()
      pendingHref.current = href
      setPhase('cover')
    },
    [clearTimers, prefersReducedMotion, router],
  )

  return (
    <PageTransitionContext.Provider value={{ navigate }}>
      {children}
      {phase !== 'idle' ? <CurtainOverlay phase={phase} step={step} /> : null}
    </PageTransitionContext.Provider>
  )
}
