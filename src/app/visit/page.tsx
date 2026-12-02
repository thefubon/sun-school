import { VisitQuestions } from '@/components/VisitQuestions'
import { GardenHero } from '@/components/ui/GardenHero'
import { LazyImage } from '@/components/ui/LazyImage'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { organization } from '@/data/organization'
import { englishProgram } from '@/data/programs'
import { pagesSeo } from '@/data/seo'
import { createMetadata } from '@/lib/metadata'
import { T } from '@/components/ui/T'

export const metadata = createMetadata(pagesSeo.visit)

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 md:py-8">
      <GardenHero tone="yellow" title="Первое знакомство" description="Как ребёнка встретят утром? Кто будет рядом, пока он осваивается? Соберите вопросы и договоритесь о встрече в Sun Lilia." image="/assets/images/garden/reader.webp">
        <a href="#questions"><T>Собрать вопросы</T></a><a href={organization.phoneHref}><T>Позвонить в центр</T></a>
      </GardenHero>
      <div id="questions" className="mt-6 scroll-mt-24"><VisitQuestions /></div>
      <section className="mt-6 grid items-start gap-5 rounded-[2rem] bg-[#f6f4fa] p-5 sm:p-8 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <h2 className="mb-4 text-h2 font-extrabold tracking-tight"><T>Перед встречей</T></h2>
        <details className="mb-2 rounded-2xl bg-white px-4 py-2">
          <summary className="cursor-pointer py-2 text-lg font-bold"><T>Куда приезжать?</T></summary>
          <p className="pb-2 text-sun-muted"><T>{`${organization.address}. Согласуйте время по телефону.`}</T>{' '}
            <TransitionLink href="/contacts" className="font-semibold underline"><T>Посмотреть на карте</T></TransitionLink>
          </p>
        </details>
        <details className="mb-2 rounded-2xl bg-white px-4 py-2">
          <summary className="cursor-pointer py-2 text-lg font-bold"><T>С кем познакомится ребёнок?</T></summary>
          <p className="max-w-2xl pb-2 text-sun-muted">
            <T>Можно заранее посмотреть фотографии воспитателей вместе с ребёнком. При звонке уточните, кто ведёт группу его возраста.</T>{' '}
            <TransitionLink href="/team" className="font-semibold underline"><T>Познакомиться с педагогами</T></TransitionLink>
          </p>
        </details>
        <details className="mb-2 rounded-2xl bg-white px-4 py-2">
          <summary className="cursor-pointer py-2 text-lg font-bold"><T>Что можно попробовать уже дома?</T></summary>
          <p className="max-w-2xl pb-2 text-sun-muted">
            <T>{`Английская программа рассчитана на возраст ${englishProgram.age}. Для знакомства с её темами можно открыть игру «Бюро находок» и вместе разгадать три записки.`}</T>{' '}
            <TransitionLink href="/play" className="font-semibold underline"><T>Поиграть вместе</T></TransitionLink>
          </p>
        </details>
        </div>
        <div>
          <LazyImage src="/assets/images/restored/about.webp" alt="Воспитатель и ребёнок вместе играют на ковре" className="aspect-[3/2] rounded-3xl" imageClassName="object-cover object-[50%_25%]" sizes="(max-width: 1024px) 90vw, 450px" />
          <p className="mt-3 text-sm font-bold">{organization.schedule.hours} · <a className="underline" href={organization.phoneHref}>{organization.phone}</a></p>
        </div>
      </section>
    </div>
  )
}
