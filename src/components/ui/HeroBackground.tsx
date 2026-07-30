'use client'

import { motion, useTransform, type MotionValue } from 'framer-motion'
import { BookOpen, Heart, Sparkles, Sun } from '@/components/ui/icons'

const blurs = [
  {
    className: 'left-[6%] top-[12%] h-28 w-28 bg-sun-orange/30 md:h-32 md:w-32',
    y: 40,
    duration: 14,
    delay: 0,
  },
  {
    className: 'right-[8%] top-[18%] h-24 w-24 bg-sun-teal/35 md:h-28 md:w-28',
    y: 55,
    duration: 16,
    delay: 0.8,
  },
  {
    className: 'bottom-[16%] left-[14%] h-32 w-32 bg-sun-lavender/25 md:h-36 md:w-36',
    y: 35,
    duration: 18,
    delay: 1.4,
  },
  {
    className: 'bottom-[20%] right-[12%] h-24 w-24 bg-sun-green/30 md:h-28 md:w-28',
    y: 48,
    duration: 15,
    delay: 0.4,
  },
]

const dots = [
  { size: 10, color: 'bg-sun-orange/55', left: '12%', top: '22%', duration: 7, delay: 0 },
  { size: 8, color: 'bg-sun-teal/50', left: '22%', top: '62%', duration: 9, delay: 0.6 },
  { size: 12, color: 'bg-sun-lavender/50', left: '34%', top: '38%', duration: 8, delay: 1.1 },
  { size: 9, color: 'bg-sun-green/55', left: '48%', top: '14%', duration: 10, delay: 1.6 },
  { size: 7, color: 'bg-sun-orange/45', left: '58%', top: '70%', duration: 6, delay: 0.3 },
  { size: 11, color: 'bg-sun-teal/45', left: '70%', top: '34%', duration: 11, delay: 2 },
  { size: 8, color: 'bg-sun-lavender/45', left: '82%', top: '56%', duration: 8, delay: 0.9 },
  { size: 10, color: 'bg-sun-green/50', left: '90%', top: '24%', duration: 9, delay: 1.3 },
]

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

interface HeroBackgroundProps {
  scrollYProgress: MotionValue<number>
  reduceMotion?: boolean
}

export function HeroBackground({ scrollYProgress, reduceMotion = false }: HeroBackgroundProps) {
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 120])
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduceMotion ? 1 : 0.3])

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
      style={{ y: bgY, opacity: bgOpacity }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-sun-cream via-white to-sun-teal-light/25" />

      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(254,243,232,0.95), transparent 28%), radial-gradient(circle at 82% 18%, rgba(232,244,243,0.85), transparent 26%), radial-gradient(circle at 72% 78%, rgba(240,235,245,0.75), transparent 28%), radial-gradient(circle at 28% 72%, rgba(244,248,232,0.8), transparent 24%)',
        }}
      />

      {blurs.map((blur, i) => (
        <BlurOrb
          key={i}
          {...blur}
          scrollYProgress={scrollYProgress}
          index={i}
          reduceMotion={reduceMotion}
        />
      ))}

      {dots.map((dot, i) => (
        <motion.span
          key={`dot-${i}`}
          className={`absolute rounded-full ${dot.color}`}
          style={{
            width: dot.size,
            height: dot.size,
            left: dot.left,
            top: dot.top,
          }}
          animate={{
            y: [0, -12, 0],
            x: [0, 5, 0],
            opacity: [0.55, 0.95, 0.55],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: dot.delay,
          }}
        />
      ))}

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

function BlurOrb({
  className,
  y,
  duration,
  delay,
  scrollYProgress,
  index,
  reduceMotion = false,
}: {
  className: string
  y: number
  duration: number
  delay: number
  scrollYProgress: MotionValue<number>
  index: number
  reduceMotion?: boolean
}) {
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : y + index * 10],
  )

  return (
    <motion.div
      className={`absolute rounded-full blur-2xl ${className}`}
      style={{ y: parallaxY }}
    >
      <motion.div
        className="h-full w-full rounded-full"
        animate={{
          y: [0, -16, 0],
          x: [0, index % 2 === 0 ? 10 : -10, 0],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
      />
    </motion.div>
  )
}
