import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const VIDEO = '/assets/videos/ambient.mp4'

export function AmbientBackground() {
  const areaRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20 })

  const orb1X = useTransform(x, (v) => v * 24)
  const orb1Y = useTransform(y, (v) => v * 18)
  const orb2X = useTransform(x, (v) => v * -16)
  const orb2Y = useTransform(y, (v) => v * -22)

  useEffect(() => {
    const el = areaRef.current
    if (!el) return

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2)
      rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2)
    }

    const onLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [rawX, rawY])

  return (
    <div ref={areaRef} className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      >
        <source src={VIDEO} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-sun-lavender-light/75 via-white/50 to-sun-teal-light/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(242,157,82,0.22),transparent_50%),radial-gradient(ellipse_at_80%_60%,rgba(129,184,179,0.25),transparent_45%)]" />

      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute -right-20 top-[12%] h-72 w-72 rounded-full bg-sun-orange/25 blur-3xl"
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute -left-16 bottom-[18%] h-80 w-80 rounded-full bg-sun-teal/30 blur-3xl"
      />

      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-sun-cream/90 to-transparent" />
    </div>
  )
}
