'use client'

import { motion } from 'framer-motion'
import { BookOpen, Heart, Sparkles, Sun } from '@/components/ui/icons'

const defaultIconOpacity = [0.3, 0.5, 0.35, 0.45, 0.3]
const softIconOpacity = [0.15, 0.28, 0.2, 0.25, 0.15]

const icons = [
  {
    Icon: Sun,
    className: 'left-0 top-0 text-sun-orange/40',
    delay: 0,
    size: 'h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20',
    floatY: 20,
    floatX: 6,
    rotate: 12,
  },
  {
    Icon: BookOpen,
    className: 'right-0 top-2 text-sun-teal-dark/20 md:top-4',
    delay: 1.2,
    size: 'h-10 w-10 md:h-14 md:w-14 lg:h-[4.5rem] lg:w-[4.5rem]',
    floatY: 18,
    floatX: -6,
    rotate: 10,
    opacityRange: softIconOpacity,
  },
  {
    Icon: Heart,
    className: 'bottom-10 left-0 text-sun-lavender/22 md:bottom-14',
    delay: 2.2,
    size: 'h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20',
    floatY: 22,
    floatX: 6,
    rotate: 14,
    opacityRange: softIconOpacity,
  },
  {
    Icon: Sparkles,
    className: 'right-0 bottom-16 text-sun-green/40 md:bottom-20',
    delay: 3,
    size: 'h-10 w-10 md:h-14 md:w-14 lg:h-[4.5rem] lg:w-[4.5rem]',
    floatY: 19,
    floatX: -6,
    rotate: 16,
  },
]

interface HeroFloatingIconsProps {
  reduceMotion?: boolean
}

export function HeroFloatingIcons({ reduceMotion = false }: HeroFloatingIconsProps) {
  if (reduceMotion) return null

  return (
    <div
      className="pointer-events-none absolute -inset-10 z-30 hidden md:block md:-inset-14 lg:-inset-20"
      aria-hidden
    >
      {icons.map(({ Icon, className, delay, size, floatY, floatX, rotate, opacityRange }) => (
        <motion.div
          key={className}
          className={`absolute ${className}`}
          animate={{
            y: [0, -floatY, 0, floatY * 0.45, 0],
            x: [0, floatX, 0, -floatX * 0.6, 0],
            rotate: [0, rotate, -rotate * 0.75, rotate * 0.5, 0],
            scale: [1, 1.12, 0.96, 1.08, 1],
            opacity: opacityRange ?? defaultIconOpacity,
          }}
          transition={{
            duration: 5 + delay * 0.35,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          }}
        >
          <Icon className={size} strokeWidth={1.85} />
        </motion.div>
      ))}
    </div>
  )
}
