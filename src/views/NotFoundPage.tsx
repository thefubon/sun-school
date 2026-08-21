'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookMarked, MapPin, Users } from '@/components/ui/icons'
import { FloatingShape } from '@/components/ui/AnimatedSection'
import { BrandStripe } from '@/components/ui/BrandTiles'
import { Button } from '@/components/ui/Button'
import { FollowEyes } from '@/components/ui/FollowEyes'
import { HeroFloatingIcons } from '@/components/ui/HeroFloatingIcons'
import { Magnetic } from '@/components/ui/Magnetic'
import { IconBubble, InfoCard } from '@/components/ui/SectionTitle'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { T } from '@/components/ui/T'
import { nbspDeep } from '@/utils/nbsp'

const shortcuts = nbspDeep([
  {
    href: '/programs',
    title: 'Программы',
    text: 'Английский для дошкольников — в игровом формате.',
    icon: BookMarked,
    color: 'orange' as const,
  },
  {
    href: '/team',
    title: 'Педагоги',
    text: 'Познакомьтесь с командой Sun School.',
    icon: Users,
    color: 'teal' as const,
  },
  {
    href: '/contacts',
    title: 'Контакты',
    text: 'Адрес, телефон и запись на консультацию.',
    icon: MapPin,
    color: 'lavender' as const,
  },
])

function LostSun() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden
      animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, 5, 0, -5, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex h-[clamp(4.5rem,12vw,8rem)] w-[clamp(4.5rem,12vw,8rem)] shrink-0 items-center justify-center"
    >
      <div className="absolute inset-0 rounded-full bg-sun-orange/25 blur-xl" />
      <div className="relative flex size-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-sun-orange to-[#e88a3d] shadow-xl shadow-sun-orange/25">
        <FollowEyes size="lg" />
        <span className="mt-1 h-2.5 w-7 rounded-b-full border-b-[3px] border-white/90 md:mt-1.5 md:h-3 md:w-8" />
      </div>
    </motion.div>
  )
}

export function NotFoundPage() {
  return (
    <section className="relative flex min-h-[calc(100dvh-3.5rem)] flex-col overflow-hidden bg-gradient-to-br from-sun-orange-light/50 via-white to-sun-teal-light/40 xl:min-h-[calc(100dvh-5.75rem)]">
      <FloatingShape color="bg-sun-orange/20" className="left-[8%] top-16 h-36 w-36" />
      <FloatingShape color="bg-sun-teal/20" className="right-[10%] top-24 h-28 w-28" delay={0.8} />
      <FloatingShape
        color="bg-sun-lavender/20"
        className="bottom-20 left-[12%] h-24 w-24"
        delay={1.4}
      />
      <FloatingShape
        color="bg-sun-green/25"
        className="bottom-16 right-[14%] h-32 w-32"
        delay={0.4}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-8 text-center md:py-10"
        >
          <div className="relative mx-auto w-fit">
            <HeroFloatingIcons />
            <Magnetic className="flex items-center justify-center gap-2 sm:gap-4">
              <span
                aria-hidden
                className="hero-title-gradient text-[clamp(4.5rem,14vw,8.5rem)] font-extrabold leading-none"
              >
                4
              </span>
              <LostSun />
              <span
                aria-hidden
                className="hero-title-gradient text-[clamp(4.5rem,14vw,8.5rem)] font-extrabold leading-none"
              >
                4
              </span>
            </Magnetic>
          </div>

          <BrandStripe className="mx-auto mt-6 max-w-[7.5rem] rounded-full" />

          <h1 className="mt-6 text-balance text-h2 font-extrabold leading-snug tracking-tight text-sun-dark">
            <T>Кажется, эта страница ушла на переменку</T>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lead leading-relaxed text-sun-muted">
            <T>Такого адреса нет, но в Sun School всегда есть куда заглянуть — на главную, к программам или к педагогам.</T>
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button href="/">На главную</Button>
            <Button href="/programs" variant="outline">
              Наши программы
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pb-12 md:pb-16"
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shortcuts.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TransitionLink href={item.href} className="group block h-full rounded-3xl">
                  <InfoCard className="h-full">
                    <IconBubble color={item.color}>
                      <item.icon className="h-5 w-5" />
                    </IconBubble>
                    <h2 className="mt-4 text-h3 font-bold text-sun-dark">{item.title}</h2>
                    <p className="mt-2 text-body leading-relaxed text-sun-muted">{item.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-body font-bold text-sun-orange transition-colors group-hover:text-[#e88a3d]">
                      <T>Перейти</T>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </InfoCard>
                </TransitionLink>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
