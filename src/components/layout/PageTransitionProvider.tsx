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
import { useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'

type TransitionPhase = 'idle' | 'cover' | 'reveal'

interface PageTransitionContextValue {
  navigate: (href: string) => void
}

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null)

/** Soft logo palette — light tints from Sun School brand */
const waveColors = {
  teal: '#c5e3df',
  orange: '#fdebd8',
  green: '#e8f0c4',
  lavender: '#ebe3f2',
  cream: '#fffbf5',
} as const

export function usePageTransition() {
  const context = useContext(PageTransitionContext)
  if (!context) {
    throw new Error('usePageTransition must be used within PageTransitionProvider')
  }
  return context
}

function WaveTopCrest() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(28vh,220px)] -translate-y-[calc(100%-2px)] overflow-hidden"
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-full w-full sun-wave-drift-a"
      >
        <path
          fill={waveColors.green}
          d="M0,210 C180,70 360,250 540,130 C720,40 900,230 1080,110 C1260,50 1380,170 1440,150 L1440,320 L0,320 Z"
        />
      </svg>
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-2 h-full w-full sun-wave-drift-b"
      >
        <path
          fill={waveColors.orange}
          d="M0,170 C220,280 440,90 660,190 C880,290 1100,80 1320,180 C1380,210 1410,150 1440,165 L1440,320 L0,320 Z"
        />
      </svg>
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-4 h-full w-full sun-wave-drift-c"
      >
        <path
          fill={waveColors.teal}
          d="M0,140 C240,240 480,60 720,170 C960,280 1200,70 1440,155 L1440,320 L0,320 Z"
        />
      </svg>
    </div>
  )
}

function WaveBottomCrest() {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full sm:h-16"
      aria-hidden
    >
      <path
        fill={waveColors.green}
        d="M0,36 C240,58 480,18 720,36 C960,54 1200,16 1440,34 L1440,80 L0,80 Z"
      />
    </svg>
  )
}

function WaveFillBody() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(180deg, ${waveColors.teal} 0%, ${waveColors.cream} 40%, ${waveColors.orange} 72%, ${waveColors.green} 100%)`,
      }}
    />
  )
}

function WavePanel() {
  return (
    <div className="relative h-full min-h-full w-full overflow-hidden">
      <WaveFillBody />
      <WaveBottomCrest />
      <WaveTopCrest />
    </div>
  )
}

function WaveCurtain({
  phase,
  onCoverComplete,
  onRevealComplete,
}: {
  phase: Exclude<TransitionPhase, 'idle'>
  onCoverComplete: () => void
  onRevealComplete: () => void
}) {
  return (
    <div className="fixed inset-0 z-100 overflow-hidden">
      <motion.div
        className="absolute inset-x-0 bottom-0 overflow-hidden"
        initial={{ height: '0%', y: '0%' }}
        animate={
          phase === 'cover'
            ? { height: '100%', y: '0%' }
            : { height: '100%', y: '-100%' }
        }
        transition={{
          duration: phase === 'cover' ? 0.4 : 0.36,
          ease: [0.4, 0, 0.2, 1],
        }}
        onAnimationComplete={() => {
          if (phase === 'cover') onCoverComplete()
          else onRevealComplete()
        }}
      >
        <WavePanel />
      </motion.div>
    </div>
  )
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<TransitionPhase>('idle')
  const pendingHref = useRef<string | null>(null)
  const isAnimating = useRef(false)

  useEffect(() => {
    if (phase === 'idle') {
      isAnimating.current = false
    }
  }, [phase])

  const navigate = useCallback(
    (href: string) => {
      if (isAnimating.current) return

      if (prefersReducedMotion) {
        router.push(href)
        return
      }

      isAnimating.current = true
      pendingHref.current = href
      setPhase('cover')
    },
    [prefersReducedMotion, router],
  )

  const handleCoverComplete = useCallback(() => {
    if (pendingHref.current) {
      router.push(pendingHref.current)
      pendingHref.current = null
    }
    setPhase('reveal')
  }, [router])

  const handleRevealComplete = useCallback(() => {
    setPhase('idle')
  }, [])

  return (
    <PageTransitionContext.Provider value={{ navigate }}>
      {children}
      {phase !== 'idle' ? (
        <WaveCurtain
          phase={phase}
          onCoverComplete={handleCoverComplete}
          onRevealComplete={handleRevealComplete}
        />
      ) : null}
    </PageTransitionContext.Provider>
  )
}
