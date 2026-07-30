import type { ReactNode } from 'react'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  dark?: boolean
}

export function GlassPanel({ children, className = '', dark = false }: GlassPanelProps) {
  return (
    <div
      className={
        dark
          ? `rounded-[2rem] border border-white/10 bg-sun-dark/88 shadow-2xl shadow-black/25 backdrop-blur-2xl md:rounded-[2.5rem] ${className}`
          : `rounded-[2rem] border border-white/60 bg-white/62 shadow-[0_28px_90px_rgba(129,184,179,0.22)] backdrop-blur-2xl md:rounded-[2.5rem] ${className}`
      }
    >
      {children}
    </div>
  )
}
