import { Clock, Mail, MapPin, Navigation, Phone } from '@/components/ui/icons'
import { AnimatedSection, FadeIn } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { IconBubble, InfoCard, SectionTitle } from '@/components/ui/SectionTitle'
import { YandexMap } from '@/components/ui/YandexMap'
import { organization } from '@/data/organization'
import { getYandexMapAppUrl } from '@/lib/yandex-maps'
import { LazyImage } from '@/components/ui/LazyImage'
import { T } from '@/components/ui/T'

const mapRouteUrl = getYandexMapAppUrl()

const contactCards = [
  {
    icon: MapPin,
    color: 'teal' as const,
    title: 'Адрес',
    content: (
      <>
        <p className="text-body leading-relaxed text-sun-muted">{organization.address}</p>
        <a
          href={mapRouteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-body font-semibold text-sun-teal-dark transition-colors hover:text-sun-dark hover:underline"
        >
          <Navigation className="h-4 w-4" />
          <T>Построить маршрут</T>
        </a>
      </>
    ),
  },
  {
    icon: Phone,
    color: 'orange' as const,
    title: 'Телефон',
    content: (
      <>
        <a
          href={organization.phoneHref}
          className="block text-accent font-extrabold text-sun-orange transition-colors hover:text-[#e88a3d]"
        >
          {organization.phone}
        </a>
        <p className="mt-2 text-body text-sun-muted">
          <T>Звоните в рабочие часы центра</T>
        </p>
      </>
    ),
  },
  {
    icon: Clock,
    color: 'green' as const,
    title: 'График работы',
    content: (
      <p className="text-lead font-semibold text-sun-dark">{organization.schedule.hours}</p>
    ),
  },
]

export function ContactsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-sun-teal-light/40 via-white to-sun-orange-light/25 pb-10 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 pt-6 md:px-6 md:pt-12 lg:px-8">
          <AnimatedSection className="[&_.max-w-3xl]:mb-5 md:[&_.max-w-3xl]:mb-8">
            <SectionTitle
              badge="Контакты"
              title="Мы всегда рады встрече!"
              subtitle="Приходите познакомиться с нашим центром, задайте вопросы или запишитесь на занятия."
              align="left"
              accent="teal"
              headingLevel="h1"
            />
        </AnimatedSection>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {contactCards.map((card, index) => (
            <FadeIn key={card.title} delay={index * 0.08}>
              <InfoCard className="h-full">
                <div className="flex h-full flex-col gap-4">
                  <IconBubble color={card.color}>
                    <card.icon className="h-5 w-5" />
                  </IconBubble>
                  <div className="flex flex-1 flex-col">
                    <h3 className="text-h3 font-bold text-sun-dark">{card.title}</h3>
                    <div className="mt-2 flex-1">{card.content}</div>
                  </div>
                </div>
              </InfoCard>
            </FadeIn>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5 lg:items-stretch lg:gap-8">
          <FadeIn delay={0.1} className="flex lg:col-span-3">
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-3xl shadow-xl shadow-foreground/5 sm:min-h-[400px]">
              <YandexMap className="absolute inset-0" />
            </div>
          </FadeIn>

          <FadeIn delay={0.18} className="flex flex-col gap-6 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-foreground/5">
              <LazyImage
                src="/assets/images/contacts.jpg"
                alt="Дети на занятиях в Sun School"
                priority
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-3xl bg-gradient-to-br from-sun-teal to-sun-lavender p-6 text-white md:p-8">
              <div>
                <Mail className="mb-3 h-7 w-7 opacity-80" />
                <h3 className="text-accent font-bold">Хотите узнать больше?</h3>
                <p className="mt-2 text-body leading-relaxed text-white/90">
                  <T>
                    Позвоните нам — расскажем о программах, расписании и ответим на все вопросы.
                  </T>
                </p>
              </div>
              <div className="mt-6">
                <Button href={organization.phoneHref} variant="white" className="w-full sm:w-auto">
                  Позвонить сейчас
                </Button>
              </div>
              <p className="mt-4">
                <TransitionLink href="/visit" className="font-bold text-white underline underline-offset-4">
                  Подготовить вопросы к звонку
                </TransitionLink>
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
    </>
  )
}
