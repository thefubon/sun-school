'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { assetUrl } from '@/utils/assetUrl'
import styles from './FooterWordmark.module.css'

// The gaps between letters in the original 265 × 68 logo.
const edges = [0, 47.5, 85.5, 129, 169.75, 185.5, 202.5, 217.7, 265]
const logo = assetUrl('/assets/logo.svg')

export function FooterWordmark() {
  const root = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const [wave, setWave] = useState(false)

  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setWave(true)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    setWave(false)
    setCursor((event.clientX - bounds.left) / bounds.width * 265)
  }

  return (
    <div
      ref={root}
      id="footer-wordmark"
      role="img"
      aria-label="Sun Lilia"
      className={styles.wordmark}
      data-wave={wave}
      onPointerDown={followPointer}
      onPointerMove={followPointer}
      onPointerLeave={() => setCursor(null)}
      onPointerCancel={() => setCursor(null)}
      onPointerUp={(event) => { if (event.pointerType !== 'mouse') setCursor(null) }}
    >
      {edges.slice(1).map((end, index) => {
        const start = edges[index]
        const width = end - start
        const distance = cursor === null ? Infinity : (cursor - (start + width / 2)) / 36
        const stretch = 1 + 0.95 * Math.exp(-(distance ** 2))
        return (
          <svg
            key={start}
            aria-hidden="true"
            focusable="false"
            viewBox={`${start} 0 ${width} 68`}
            preserveAspectRatio="none"
            className={styles.letter}
            style={{
              '--width': width,
              '--stretch': width * stretch,
              '--delay': `${index * 85}ms`,
            } as CSSProperties}
          >
            <image href={logo} width="265" height="68" />
          </svg>
        )
      })}
    </div>
  )
}
