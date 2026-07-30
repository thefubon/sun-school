import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react'
import { AnimatedSection, FadeIn } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { InfoCard, SectionTitle } from '../components/ui/SectionTitle'
import { organization } from '../data/organization'
import { T } from '../components/ui/T'

export function ContactsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-sun-teal-light/50 via-white to-sun-orange-light/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              badge="Контакты"
              title="Мы всегда рады встрече!"
              subtitle="Приходите познакомиться с нашим центром, задайте вопросы или запишитесь на занятия."
              accent="teal"
            />
          </AnimatedSection>
        </div>
      </section>

      <AnimatedSection className="mx-auto max-w-7xl px-4 pb-20 md:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <FadeIn>
              <InfoCard>
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sun-teal-light">
                    <MapPin className="h-6 w-6 text-sun-teal" />
                  </div>
                  <div>
                    <h3 className="text-h3 font-bold text-sun-dark">Адрес</h3>
                    <p className="mt-1 text-body text-sun-muted">{organization.address}</p>
                    <a
                      href={`https://yandex.ru/maps/?text=${encodeURIComponent(organization.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-body font-semibold text-sun-teal-dark hover:text-sun-dark hover:underline"
                    >
                      <Navigation className="h-4 w-4" />
                      <T>Построить маршрут</T>
                    </a>
                  </div>
                </div>
              </InfoCard>
            </FadeIn>

            <FadeIn delay={0.1}>
              <InfoCard>
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sun-orange-light">
                    <Phone className="h-6 w-6 text-sun-orange" />
                  </div>
                  <div>
                    <h3 className="text-h3 font-bold text-sun-dark">Телефон</h3>
                    <a
                      href={organization.phoneHref}
                      className="mt-1 block fl-text-lg/xl font-extrabold text-sun-orange transition-colors hover:text-[#e88a3d]"
                    >
                      {organization.phone}
                    </a>
                    <p className="mt-1 text-body text-sun-muted">
                      <T>Звоните в рабочие часы центра</T>
                    </p>
                  </div>
                </div>
              </InfoCard>
            </FadeIn>

            <FadeIn delay={0.2}>
              <InfoCard>
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sun-green-light">
                    <Clock className="h-6 w-6 text-sun-green" />
                  </div>
                  <div>
                    <h3 className="text-h3 font-bold text-sun-dark">График работы</h3>
                    <p className="mt-1 text-lead font-semibold text-sun-dark">
                      {organization.schedule.hours}
                    </p>
                    <p className="mt-2 text-body leading-relaxed text-sun-muted">
                      {organization.schedule.mode}
                    </p>
                  </div>
                </div>
              </InfoCard>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="rounded-3xl bg-gradient-to-r from-sun-teal to-sun-lavender p-8 text-white">
                <Mail className="mb-3 h-8 w-8 opacity-80" />
                <h3 className="fl-text-xl/2xl font-bold">Хотите узнать больше?</h3>
                <p className="mt-2 text-lead text-white/90">
                  <T>Позвоните нам — мы расскажем о программах, расписании и ответим на все вопросы.</T>
                </p>
                <div className="mt-6">
                  <Button
                    href={organization.phoneHref}
                    className="!bg-white !text-sun-teal !shadow-none hover:!bg-sun-cream"
                  >
                    Позвонить сейчас
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <iframe
                title="Карта Sun School"
                src={`https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(organization.address)}&z=16`}
                className="h-[400px] w-full border-0 lg:h-full lg:min-h-[520px]"
                allowFullScreen
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12 overflow-hidden rounded-3xl">
            <img
              src="/assets/images/contacts.png"
              alt="Дети на занятиях"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </FadeIn>
      </AnimatedSection>
    </>
  )
}
