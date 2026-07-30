import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react'
import { AnimatedSection, FadeIn } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { IconBubble, InfoCard, SectionTitle } from '../components/ui/SectionTitle'
import { PageMeta } from '../components/seo/PageMeta'
import { organization } from '../data/organization'
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '../data/seo'
import { T } from '../components/ui/T'

const contactCards = [
  {
    icon: MapPin,
    color: 'teal' as const,
    title: 'Адрес',
    content: (
      <>
        <p className="text-body leading-relaxed text-sun-muted">{organization.address}</p>
        <a
          href={`https://yandex.ru/maps/?text=${encodeURIComponent(organization.address)}`}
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
          className="block fl-text-lg/xl font-extrabold text-sun-orange transition-colors hover:text-[#e88a3d]"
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
      <>
        <p className="text-lead font-semibold text-sun-dark">{organization.schedule.hours}</p>
        <p className="mt-2 text-body leading-relaxed text-sun-muted">
          {organization.schedule.mode}
        </p>
      </>
    ),
  },
]

export function ContactsPage() {
  return (
    <>
      <PageMeta
        {...pagesSeo.contacts}
        jsonLd={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Контакты', path: '/contacts' },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-sun-teal-light/40 via-white to-sun-orange-light/25 pb-16 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-16 lg:px-8">
          <AnimatedSection className="[&_.max-w-3xl]:mb-8">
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

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-5 lg:gap-8">
          <FadeIn delay={0.1} className="lg:col-span-3">
            <div className="h-full min-h-[320px] overflow-hidden rounded-3xl shadow-xl sm:min-h-[400px] lg:min-h-[480px]">
              <iframe
                title="Карта Sun School"
                src={`https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(organization.address)}&z=16`}
                className="h-full w-full min-h-[320px] border-0 sm:min-h-[400px] lg:min-h-[480px]"
                allowFullScreen
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.18} className="flex flex-col gap-6 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl shadow-md">
              <img
                src="/assets/images/contacts.png"
                alt="Дети на занятиях в Sun School"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-3xl bg-gradient-to-br from-sun-teal to-sun-lavender p-6 text-white md:p-8">
              <div>
                <Mail className="mb-3 h-7 w-7 opacity-80" />
                <h3 className="fl-text-lg/xl font-bold">Хотите узнать больше?</h3>
                <p className="mt-2 text-body leading-relaxed text-white/90">
                  <T>
                    Позвоните нам — расскажем о программах, расписании и ответим на все вопросы.
                  </T>
                </p>
              </div>
              <div className="mt-6">
                <Button
                  href={organization.phoneHref}
                  className="w-full !bg-white !text-sun-teal !shadow-none hover:!bg-sun-cream sm:w-auto"
                >
                  Позвонить сейчас
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
    </>
  )
}
