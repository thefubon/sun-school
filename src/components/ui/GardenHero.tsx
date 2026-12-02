'use client'

import type { PointerEvent, ReactNode } from 'react'
import { SiteImage } from '@/components/ui/SiteImage'
import { nbsp } from '@/utils/nbsp'
import styles from './GardenHero.module.css'

interface Props {
  tone: 'yellow' | 'lilac' | 'mint' | 'peach'
  title: string
  description: string
  image: string
  photo?: boolean
  alt?: string
  children: ReactNode
}

function moveScene(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const hero = event.currentTarget
  const bounds = hero.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  hero.style.setProperty('--shift-x', `${x * 14}px`)
  hero.style.setProperty('--shift-y', `${y * 10}px`)
}

function resetScene(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--shift-x')
  event.currentTarget.style.removeProperty('--shift-y')
}

export function GardenHero({ tone, title, description, image, photo, alt = '', children }: Props) {
  return (
    <header className={styles.hero} data-tone={tone} onPointerMove={moveScene} onPointerLeave={resetScene}>
      <div className={styles.copy}>
        <h1>{nbsp(title)}</h1>
        <p>{nbsp(description)}</p>
        <div className={styles.actions}>{children}</div>
      </div>
      <div className={styles.art} data-photo={photo || undefined}>
        <span className={styles.star} aria-hidden="true">✦</span>
        <SiteImage src={image} sizes="(max-width: 620px) 48vw, 380px" alt={alt} fetchPriority="high" />
        <span className={styles.spark} aria-hidden="true">✧</span>
      </div>
    </header>
  )
}
