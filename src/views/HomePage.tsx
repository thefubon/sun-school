'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Heart,
  Sparkles,
  Sun,
  Users,
} from '@/components/ui/icons'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { AnimatedSection, FadeIn, FloatingShape } from '@/components/ui/AnimatedSection'
import { HeroBackground } from '@/components/ui/HeroBackground'
import { Button } from '@/components/ui/Button'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { programs } from '@/data/programs'
import { teamMembers } from '@/data/team'
import { organization } from '@/data/organization'
import { nbsp, nbspDeep } from '@/utils/nbsp'
import { LazyImage } from '@/components/ui/LazyImage'
import { GallerySlider } from '@/components/ui/GallerySlider'
import { T } from '@/components/ui/T'

const features = nbspDeep([
  {
    icon: Sun,
    image: '/assets/images/features/feature-warm.jpg',
    imageAlt: 'Занятие в кругу на ковре в Sun School',
    blobClass: 'blob-shape',
    title: 'Тёплая атмосфера',
    text: 'Создаём пространство, где каждый ребёнок чувствует себя уверенно и счастливо.',
    color: 'bg-sun-orange-light text-sun-orange',
  },
  {
    icon: BookOpen,
    image: '/assets/images/features/feature-programs.jpg',
    imageAlt: 'Дети учатся за партами в Sun School',
    blobClass: 'blob-shape-alt',
    title: 'Развивающие программы',
    text: 'Обучение через игру, творчество и живое общение — так знания запоминаются надолго.',
    color: 'bg-sun-teal-light text-sun-teal',
  },
  {
    icon: Heart,
    image: '/assets/images/features/feature-care.jpg',
    imageAlt: 'Индивидуальная работа с ребёнком в Sun School',
    blobClass: 'blob-shape-soft',
    title: 'Забота о каждом',
    text: 'Индивидуальный подход и внимание к потребностям каждого малыша.',
    color: 'bg-sun-lavender-light text-sun-lavender',
  },
  {
    icon: Users,
    image: '/assets/images/features/feature-teachers.jpg',
    imageAlt: 'Команда педагогов Sun School',
    blobClass: 'blob-shape-wave',
    title: 'Опытные педагоги',
    text: 'Команда профессионалов с педагогическим и психологическим образованием.',
    color: 'bg-sun-green-light text-sun-green',
  },
])

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : 40])
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -24])

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden bg-white">
        <HeroBackground scrollYProgress={scrollYProgress} reduceMotion={isMobile} />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-x-8 gap-y-5 px-4 pt-8 pb-24 md:gap-x-12 md:gap-y-6 md:px-6 md:py-16 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-y-5 lg:px-8 lg:py-24">
          <motion.div
            style={{ y: heroTextY }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:col-start-1 lg:row-start-1"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-sun-orange-light px-4 py-2 fl-text-sm/base font-bold text-sun-orange lg:hidden">
              <Sparkles className="h-4 w-4" />
              <T>Детский образовательный центр</T>
            </span>
            <h1 className="text-balance text-display font-extrabold leading-[1.12] text-sun-dark">
              {nbsp('Солнце знаний для')}{' '}
              <span className="bg-gradient-to-r from-sun-teal via-sun-orange to-sun-lavender bg-clip-text text-transparent">
                {nbsp('вашего ребёнка')}
              </span>
            </h1>
          </motion.div>

          <motion.div
            style={{ y: heroImageY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative order-2 flex flex-col gap-4 pb-14 md:pb-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-10 lg:self-center"
          >
            <span className="hidden items-center gap-2 self-start rounded-full bg-sun-orange-light px-4 py-2 fl-text-sm/base font-bold text-sun-orange lg:inline-flex">
              <Sparkles className="h-4 w-4" />
              <T>Детский образовательный центр</T>
            </span>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rotate-2 rounded-[1.75rem] bg-sun-orange-light"
              />
              <div
                aria-hidden
                className="absolute -inset-1.5 -rotate-1 rounded-[1.75rem] bg-sun-teal-light"
              />
              <div className="hero-photo-frame overflow-hidden bg-sun-teal-light/30">
                <LazyImage
                  src="/assets/images/hero.jpg"
                  alt="Счастливые дети в Sun School"
                  priority
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="aspect-[3/2] w-full"
                  imageClassName="object-cover object-[center_20%] scale-[1.28] translate-y-10"
                />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 left-0 rounded-2xl bg-white p-4 shadow-xl shadow-foreground/5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sun-green-light">
                  <GraduationCap className="h-6 w-6 text-sun-green" />
                </div>
                <div>
                  <p className="fl-text-xl/2xl font-extrabold text-sun-dark">4–7</p>
                  <p className="text-caption text-sun-muted"><T>лет — наш возраст</T></p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: heroTextY }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="order-3 lg:col-start-1 lg:row-start-2 lg:-mt-1"
          >
            <p className="max-w-xl text-lead leading-relaxed text-sun-muted">
              <T>Sun School — это место, где обучение превращается в приключение. Мы помогаем детям раскрывать таланты, учиться с радостью и уверенно шагать в будущее.</T>
            </p>
            <div className="mt-8 flex flex-col gap-6 md:flex-row md:flex-wrap md:gap-4">
              <Button href="/programs" className="w-full md:w-auto">
                Наши программы
              </Button>
              <Button href="/contacts" variant="outline" className="w-full md:w-auto">
                Связаться с нами
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <SectionTitle
          badge="Почему мы"
          title="Sun School — это больше, чем занятия"
          subtitle="Мы создаём среду, в которой ребёнок хочет учиться, играть и расти каждый день."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.1}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white">
                <div className="relative p-4 pb-0 sm:p-5 sm:pb-0">
                  <div
                    className={`${feature.blobClass} relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-2`}
                  >
                    <LazyImage
                      src={feature.image}
                      alt={feature.imageAlt}
                      className="aspect-[16/10] w-full"
                      imageClassName="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div
                      className={`absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-sm ${feature.color}`}
                    >
                      <feature.icon className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="mb-2 text-h3 font-bold leading-snug text-sun-dark">
                    {feature.title}
                  </h3>
                  <p className="text-body text-sun-muted">{feature.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </AnimatedSection>

      <section className="bg-sun-cream/60 py-16 md:py-20">
        <AnimatedSection className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionTitle
            badge="Занятия"
            title="Как проходит день в Sun School"
            subtitle="Творчество, движение, эксперименты и радостные праздники — каждый день приносит новые открытия."
            accent="green"
          />
        </AnimatedSection>
        <div className="mt-8 md:mt-10">
          <GallerySlider />
        </div>
      </section>

      <section className="bg-sun-teal-light/40 py-16 md:py-20">
        <AnimatedSection className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionTitle
            badge="Программы"
            title={programs[0].title}
            subtitle="Дополнительная общеразвивающая программа для малышей, которые только начинают знакомство с английским языком."
            accent="orange"
          />
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-foreground/5">
              <LazyImage
                src={programs[0].image}
                alt={programs[0].title}
                className="aspect-square w-full"
                imageClassName="object-cover object-center transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                {[programs[0].age, programs[0].duration, programs[0].hours].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-4 py-2 fl-text-sm/base font-bold text-sun-dark shadow-xl shadow-foreground/5 ring-1 ring-sun-teal/30"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
              <p className="text-body leading-relaxed text-sun-dark/80">{programs[0].goal}</p>
              <TransitionLink
                href="/programs"
                className="inline-flex items-center gap-2 font-bold text-sun-orange transition-colors hover:text-[#e88a3d]"
              >
                <T>Подробнее о программе</T>
                <ArrowRight className="h-4 w-4" />
              </TransitionLink>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <AnimatedSection className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <SectionTitle
          badge="Команда"
          title="Заботливые педагоги"
          subtitle="Профессионалы, которые влюблены в своё дело и каждый день вдохновляют детей."
          accent="lavender"
        />
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-6">
          {teamMembers.map((member, i) => (
            <FadeIn key={member.id} delay={i * 0.1}>
              <div className="group overflow-hidden rounded-3xl bg-white shadow-xl shadow-foreground/5 transition-all hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <LazyImage
                    src={member.image}
                    alt={member.name}
                    className="aspect-square w-full"
                    imageClassName="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 240px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="p-3 lg:p-5">
                  <h3 className="text-sm font-bold leading-snug text-sun-dark lg:text-base">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-sun-muted lg:text-caption">
                    {member.role}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/team" variant="secondary">
            Подробнее о команде
          </Button>
        </div>
      </AnimatedSection>

      <section className="mx-4 mb-12 md:mx-6 md:mb-16 lg:mx-8">
        <AnimatedSection className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-sun-teal to-sun-lavender px-6 py-12 text-center text-white md:px-16 md:py-16">
          <FloatingShape
            color="bg-white/10"
            className="right-10 top-10 h-32 w-32"
          />
          <h2 className="relative fl-text-2xl/4xl font-extrabold">
            <T>Приходите познакомиться с Sun School!</T>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/90">
            <span className="block md:inline">{organization.address}</span>
            <span className="mx-2 hidden md:inline" aria-hidden="true">
              ·
            </span>
            <a
              href={organization.phoneHref}
              className="mt-2 inline-block whitespace-nowrap font-semibold text-white transition-opacity hover:opacity-80 md:mt-0"
            >
              {organization.phone}
            </a>
          </p>
          <div className="relative mt-8">
            <Button
              href="/contacts"
              className="!bg-white !text-sun-teal !shadow-none hover:!bg-sun-cream"
            >
              Записаться на консультацию
            </Button>
          </div>
        </AnimatedSection>
      </section>
    </>
  )
}
