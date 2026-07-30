import type { ReactNode } from 'react'
import { GlassPanel } from './GlassPanel'
import { SectionTitle } from './SectionTitle'

interface PageHeroProps {
  badge?: string
  title: string
  subtitle?: string
  accent?: 'teal' | 'orange' | 'lavender' | 'green'
}

export function PageHero({ badge, title, subtitle, accent = 'teal' }: PageHeroProps) {
  return (
    <div className="px-4 pt-4 md:px-6 md:pt-6">
      <GlassPanel className="mx-auto max-w-6xl px-8 py-12 md:px-12 md:py-16">
        <SectionTitle badge={badge} title={title} subtitle={subtitle} accent={accent} align="left" />
      </GlassPanel>
    </div>
  )
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="px-4 pb-16 pt-2 md:px-6">
      <GlassPanel className="mx-auto max-w-6xl p-8 md:p-12">{children}</GlassPanel>
    </div>
  )
}
