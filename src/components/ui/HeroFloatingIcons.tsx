'use client'

import { motion, useTransform, type MotionValue } from 'framer-motion'
import { BookOpen, Heart, Sparkles, Sun } from '@/components/ui/icons'

const defaultIconOpacity = [0.3, 0.5, 0.35, 0.45, 0.3]
const softIconOpacity = [0.15, 0.28, 0.2, 0.25, 0.15]

const icons = [
  {
    Icon: Sun,
    className: 'left-[8%] top-[24%] text-sun-orange/40',
    delay: 0,
    size: 'h-14 w-14 md:h-20 md:w-20',
    floatY: 28,
    floatX: 14,
    rotate: 12,
  },
  {
    Icon: BookOpen,
    className: 'right-[10%] top-[26%] text-sun-teal-dark/20',
    delay: 1.2,
    size: 'h-12 w-12 md:h-[4.5rem] md:w-[4.5rem]',
    floatY: 24,
    floatX: -12,
    rotate: 10,
    opacityRange: softIconOpacity,
  },
  {
    Icon: Heart,
    className: 'left-[6%] bottom-[24%] text-sun-lavender/22',
    delay: 2.2,
    size: 'h-14 w-14 md:h-20 md:w-20',
    floatY: 32,
    floatX: 10,
    rotate: 14,
    opacityRange: softIconOpacity,
  },
  {
    Icon: Sparkles,
    className: 'right-[14%] bottom-[22%] text-sun-green/40',
    delay: 3,
    size: 'h-12 w-12 md:h-[4.5rem] md:w-[4.5rem]',
    floatY: 26,
    floatX: -14,
    rotate: 16,
  },
]

interface HeroFloatingIconsProps {
  scrollYProgress: MotionValue<number>
  reduceMotion?: boolean
}

export function HeroFloatingIcons({
  scrollYProgress,
  reduceMotion = false,
}: HeroFloatingIconsProps) {
  const layerY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80])
  const layerOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduceMotion ? 1 : 0.35])

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
      style={{ y: layerY, opacity: layerOpacity }}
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
    </motion.div>
  )
}
