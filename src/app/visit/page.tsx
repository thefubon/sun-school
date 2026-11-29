import { VisitQuestions } from '@/components/VisitQuestions'
import { GardenHero } from '@/components/ui/GardenHero'
import { LazyImage } from '@/components/ui/LazyImage'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { organization } from '@/data/organization'
import { englishProgram } from '@/data/programs'
import { pagesSeo } from '@/data/seo'
import { createMetadata } from '@/lib/metadata'

export const metadata = createMetadata(pagesSeo.visit)

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 md:py-8">
      <GardenHero tone="yellow" title="Первое знакомство" description="Как ребёнка встретят утром? Кто будет рядом, пока он осваивается? Соберите вопросы и договоритесь о встрече в Sun Lilia." image="/assets/images/garden/reader.png">
        <a href="#questions">Собрать вопросы</a><a href={organization.phoneHref}>Позвонить в центр</a>
      </GardenHero>
      <div id="questions" className="mt-6 scroll-mt-24"><VisitQuestions /></div>
      <section className="mt-6 grid items-start gap-5 rounded-[2rem] bg-[#f6f4fa] p-5 sm:p-8 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <h2 className="mb-4 text-h2 font-extrabold tracking-tight">Перед встречей</h2>
        <details className="mb-2 rounded-2xl bg-white px-4 py-2">
          <summary className="cursor-pointer py-2 text-lg font-bold">Куда приезжать?</summary>
          <p className="pb-2 text-sun-muted">{organization.address}. Согласуйте время по телефону.{' '}
            <TransitionLink href="/contacts" className="font-semibold underline">Посмотреть на карте</TransitionLink>
          </p>
        </details>
        <details className="mb-2 rounded-2xl bg-white px-4 py-2">
          <summary className="cursor-pointer py-2 text-lg font-bold">С кем познакомится ребёнок?</summary>
          <p className="max-w-2xl pb-2 text-sun-muted">
            Можно заранее посмотреть фотографии воспитателей вместе с ребёнком. При звонке уточните, кто ведёт группу его возраста.{' '}
            <TransitionLink href="/team" className="font-semibold underline">Познакомиться с педагогами</TransitionLink>
          </p>
        </details>
        <details className="mb-2 rounded-2xl bg-white px-4 py-2">
          <summary className="cursor-pointer py-2 text-lg font-bold">Что можно попробовать уже дома?</summary>
          <p className="max-w-2xl pb-2 text-sun-muted">
            Английская программа рассчитана на возраст {englishProgram.age}. Для знакомства с её темами
            можно открыть игру «Бюро находок» и вместе разгадать три записки.{' '}
            <TransitionLink href="/play" className="font-semibold underline">Поиграть вместе</TransitionLink>
          </p>
        </details>
        </div>
        <div>
          <LazyImage src="/assets/images/restored/about.png" alt="Воспитатель и ребёнок вместе играют на ковре" className="aspect-[3/2] rounded-3xl" imageClassName="object-cover object-[50%_25%]" sizes="(max-width: 1024px) 90vw, 450px" />
          <p className="mt-3 text-sm font-bold">{organization.schedule.hours} · <a className="underline" href={organization.phoneHref}>{organization.phone}</a></p>
        </div>
      </section>
    </div>
  )
}
