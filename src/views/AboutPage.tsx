import {
  Building2,
  Calendar,
  Clock,
  FileText,
  MapPin,
  Phone,
  User,
} from '@/components/ui/icons'
import { LazyImage } from '@/components/ui/LazyImage'
import { AnimatedSection, FadeIn } from '@/components/ui/AnimatedSection'
import { IconBubble, InfoCard, SectionTitle } from '@/components/ui/SectionTitle'
import { basicInfoItems, organization } from '@/data/organization'
import { T } from '@/components/ui/T'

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
      <section className="bg-sun-orange-light/30 py-8 md:py-16 lg:py-20">
        <AnimatedSection className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-foreground/5">
              <LazyImage
                src="/assets/images/about.jpg"
                alt="Педагог и ребёнок на занятии в Sun School"
                priority
                loading="eager"
                fetchPriority="high"
                className="aspect-square w-full"
                imageClassName="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h1 className="text-h2 font-extrabold text-sun-dark">Наша миссия</h1>
              <p className="mt-5 text-body leading-relaxed text-sun-muted md:mt-4">
                <T>Sun School — это пространство, где каждый ребёнок раскрывает свой потенциал в атмосфере тепла, заботы и профессиональной поддержки. Мы верим, что обучение должно приносить радость, а знания — закладываться через игру, общение и живой интерес.</T>
              </p>
              <p className="mt-4 text-body leading-relaxed text-sun-muted">
                <T>Наш центр работает в формате 5-дневной недели и предлагает дополнительные образовательные программы для детей дошкольного возраста.</T>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <section className="bg-gradient-to-br from-sun-lavender-light/50 via-white to-sun-teal-light/30 py-8 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              badge="Сведения об организации"
              title="Сведения об организации, осуществляющей образовательную деятельность"
              subtitle="Информация об образовательной организации в соответствии с требованиями законодательства РФ."
              align="left"
              accent="lavender"
              headingLevel="h2"
              fullWidth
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

      <AnimatedSection className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16 lg:px-8">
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
    </>
  )
}
