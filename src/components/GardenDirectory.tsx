'use client'

import { useState } from 'react'
import { ArrowRight } from '@/components/ui/icons'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { SiteImage } from '@/components/ui/SiteImage'
import { nbsp } from '@/utils/nbsp'
import styles from '@/views/HomePage.module.css'

const filters = ['Все', 'Детям', 'Родителям'] as const

const entries = [
  { href: '/programs', label: 'Первые слова', detail: 'Английский для начинающих', group: 'Детям', image: 'lion', tone: 'lilac' },
  { href: '/visit', label: 'Первый визит', detail: 'Что узнать перед экскурсией', group: 'Родителям', image: 'reader', tone: 'yellow' },
  { href: '#day', label: 'Жизнь центра', detail: 'Прогулки, опыты и праздники', group: 'Детям', image: 'planet', tone: 'mint' },
  { href: '/team', label: 'Наши педагоги', detail: 'Кто будет рядом с ребёнком', group: 'Родителям', image: 'teacher', tone: 'peach' },
]

export function GardenDirectory() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Все')
  const shown = entries.filter(entry => filter === 'Все' || entry.group === filter)

  return (
    <nav className={styles.shortcuts} aria-labelledby="directory-heading">
      <h2 id="directory-heading">Знакомство с центром</h2>
      <div className={styles.filters} role="group" aria-label="Для кого">
        {filters.map(item => (
          <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className={styles.entries}>
        {shown.map(entry => {
          const content = (
            <>
              <SiteImage src={`/assets/images/garden/${entry.image}.webp`} sizes="(max-width: 800px) 64px, 105px" alt="" className={styles.tileArt} />
              <span><strong>{nbsp(entry.label)}</strong><small>{nbsp(entry.detail)}</small></span>
              <span className={styles.tileArrow} aria-hidden="true"><ArrowRight /></span>
            </>
          )
          return entry.href.startsWith('#')
            ? <a key={entry.href} data-tone={entry.tone} href={entry.href}>{content}</a>
            : <TransitionLink key={entry.href} data-tone={entry.tone} href={entry.href}>{content}</TransitionLink>
        })}
      </div>
    </nav>
  )
}
