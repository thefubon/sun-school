import {
  MapPin,
  Phone,
  Clock,
  Calendar,
  User,
  FileText,
  Building2,
} from 'lucide-react'
import { AnimatedSection, FadeIn } from '../components/ui/AnimatedSection'
import { IconBubble, InfoCard, SectionTitle } from '../components/ui/SectionTitle'
import { PageMeta } from '../components/seo/PageMeta'
import { basicInfoItems, organization } from '../data/organization'
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '../data/seo'
import { T } from '../components/ui/T'

const iconMap = {
  map: MapPin,
  phone: Phone,
  clock: Clock,
  calendar: Calendar,
  user: User,
  file: FileText,
  building: Building2,
}

export function AboutPage() {
  return (
    <>
      <PageMeta
        {...pagesSeo.about}
        jsonLd={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Основные сведения', path: '/about' },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-sun-lavender-light/50 via-white to-sun-teal-light/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              badge="О нас"
              title="Основные сведения"
              subtitle="Информация об образовательной организации в соответствии с требованиями законодательства РФ."
              align="left"
              accent="lavender"
              headingLevel="h1"
            />
            <div className="rounded-3xl border border-sun-lavender/20 bg-white/80 p-6 backdrop-blur-sm md:p-8">
              <p className="text-lead font-semibold text-sun-dark">
                {organization.fullName}
              </p>
              <p className="mt-2 text-body text-sun-muted">
                <T>Образовательная деятельность осуществляется по адресу:</T>{' '}
                <strong className="text-sun-dark">{organization.address}</strong>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <AnimatedSection className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {basicInfoItems.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <FadeIn key={item.title} delay={i * 0.05}>
                <InfoCard className="h-full">
                  <div className="flex gap-4">
                    <IconBubble color={item.color}>
                      <Icon className="h-5 w-5" />
                    </IconBubble>
                    <div className="min-w-0">
                      <h3 className="mb-1 text-caption font-semibold text-sun-muted">
                        {item.title}
                      </h3>
                      {'href' in item && item.href ? (
                        <a
                          href={item.href}
                          className="font-bold text-sun-teal-dark transition-colors hover:text-sun-dark"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-semibold leading-relaxed text-sun-dark">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </InfoCard>
              </FadeIn>
            )
          })}
        </div>
      </AnimatedSection>

      <section className="bg-sun-orange-light/30 py-16">
        <AnimatedSection className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/assets/images/about.png"
                alt="Детский класс Sun School"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-h2 font-extrabold text-sun-dark">Наша миссия</h2>
              <p className="mt-4 text-lead leading-relaxed text-sun-muted">
                <T>Sun School — это пространство, где каждый ребёнок раскрывает свой потенциал в атмосфере тепла, заботы и профессиональной поддержки. Мы верим, что обучение должно приносить радость, а знания — закладываться через игру, общение и живой интерес.</T>
              </p>
              <p className="mt-4 text-lead leading-relaxed text-sun-muted">
                <T>Наш центр работает в формате 5-дневной недели и предлагает дополнительные образовательные программы для детей дошкольного возраста.</T>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  )
}
