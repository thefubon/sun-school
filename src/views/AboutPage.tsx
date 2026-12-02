import { Building2, Calendar, Clock, FileText, MapPin, Phone, User } from '@/components/ui/icons'
import { GardenHero } from '@/components/ui/GardenHero'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { T } from '@/components/ui/T'
import { basicInfoItems, organization } from '@/data/organization'
import { nbsp } from '@/utils/nbsp'

const iconMap = { map: MapPin, phone: Phone, clock: Clock, calendar: Calendar, user: User, file: FileText, building: Building2 }

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-5 sm:px-6 md:space-y-9 md:py-8">
      <GardenHero tone="mint" title="О нашем центре" description="Sun Lilia — детский образовательный центр на Филёвской в Москве. Здесь дети учатся через игру, общение и живой интерес."
        image="/assets/images/restored/about.webp" alt="Педагог играет с ребёнком в Sun Lilia" photo>
        <TransitionLink href="/visit"><T>Прийти в гости</T></TransitionLink><a href="#organization"><T>Сведения об организации</T></a>
      </GardenHero>
      <section className="grid gap-4 md:grid-cols-[1.35fr_1fr]">
        <div className="rounded-3xl bg-[#fff4d1] p-6 sm:p-9">
          <h2 className="text-h2 font-extrabold tracking-tight">Наша миссия</h2>
          <p className="mt-3 max-w-2xl text-lead"><T>Sun Lilia — это пространство, где каждый ребёнок раскрывает свой потенциал в атмосфере тепла, заботы и профессиональной поддержки.</T></p>
          <p className="mt-3 text-sun-muted"><T>Мы верим, что обучение должно приносить радость, а знания — закладываться через игру, общение и живой интерес.</T></p>
        </div>
        <div className="flex flex-col justify-center rounded-3xl bg-[#f1eafa] p-6 sm:p-9">
          <Clock className="mb-3 size-8" /><h2 className="text-h3 font-extrabold">Когда мы открыты</h2>
          <p className="mt-2 text-xl">{organization.schedule.days}, {organization.schedule.time}.</p>
          <p className="mt-2 text-sun-muted"><T>В центре проходят дополнительные образовательные программы для дошкольников.</T></p>
        </div>
      </section>
      <section id="organization" className="scroll-mt-24">
        <h2 className="max-w-4xl text-h2 font-extrabold tracking-tight"><T>Сведения об организации, осуществляющей образовательную деятельность</T></h2>
        <p className="mt-3 font-bold">{organization.fullName}</p>
        <p className="mt-1 text-sun-muted">{nbsp(`Адрес образовательной деятельности — ${organization.address}.`)}</p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {basicInfoItems.map(item => {
            const Icon = iconMap[item.icon]
            return (
              <div key={item.title} className="rounded-3xl bg-[#f7f6f9] p-5">
                <dt className="flex items-center gap-3 text-sm font-bold text-sun-muted"><Icon className="size-5 shrink-0" />{item.title}</dt>
                <dd className="mt-3 font-semibold">{'href' in item && item.href ? <a className="underline" href={item.href}>{item.value}</a> : item.value}</dd>
              </div>
            )
          })}
        </dl>
      </section>
    </div>
  )
}
