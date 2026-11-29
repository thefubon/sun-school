import { VisitQuestions } from '@/components/VisitQuestions'
import { Button } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { organization } from '@/data/organization'
import { englishProgram } from '@/data/programs'
import { pagesSeo } from '@/data/seo'
import { createMetadata } from '@/lib/metadata'

export const metadata = createMetadata(pagesSeo.visit)

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-16">
      <section className="mb-8 grid items-center gap-6 md:mb-12 md:grid-cols-[1.25fr_1fr] md:gap-12">
        <div>
          <h1 className="text-display font-extrabold tracking-tight">Первое знакомство</h1>
          <p className="mt-4 max-w-xl text-lead text-sun-muted">
            Как ребёнка встретят утром? Кто будет рядом, пока он осваивается?
            Запишите, что хочется узнать о Sun School, и позвоните договориться о встрече.
          </p>
          <div className="mt-6"><Button href={organization.phoneHref}>Позвонить в центр</Button></div>
          <p className="mt-3 text-sm text-sun-muted">{organization.phone} · {organization.schedule.hours}</p>
        </div>
        <LazyImage src="/assets/images/about.jpg" alt="Воспитатель и ребёнок вместе играют на ковре"
          priority className="aspect-[3/2] rounded-3xl md:aspect-[4/3]" imageClassName="object-cover object-[50%_58%]"
          sizes="(max-width: 767px) 100vw, 460px" />
      </section>
      <VisitQuestions />
      <section className="py-8 md:py-12">
        <h2 className="mb-4 text-h2 font-extrabold tracking-tight">Перед встречей</h2>
        <details className="border-b border-gray-200 py-3">
          <summary className="cursor-pointer py-2 text-lg font-bold">Куда приезжать?</summary>
          <p className="pb-2 text-sun-muted">{organization.address}. Согласуйте время по телефону.{' '}
            <TransitionLink href="/contacts" className="font-semibold underline">Посмотреть на карте</TransitionLink>
          </p>
        </details>
        <details className="border-b border-gray-200 py-3">
          <summary className="cursor-pointer py-2 text-lg font-bold">С кем познакомится ребёнок?</summary>
          <p className="max-w-2xl pb-2 text-sun-muted">
            Можно заранее посмотреть фотографии воспитателей вместе с ребёнком. При звонке уточните, кто ведёт группу его возраста.{' '}
            <TransitionLink href="/team" className="font-semibold underline">Познакомиться с педагогами</TransitionLink>
          </p>
        </details>
        <details className="border-b border-gray-200 py-3">
          <summary className="cursor-pointer py-2 text-lg font-bold">Что можно попробовать уже дома?</summary>
          <p className="max-w-2xl pb-2 text-sun-muted">
            Английская программа рассчитана на возраст {englishProgram.age}. Для знакомства с её темами
            можно открыть игру «Бюро находок» и вместе разгадать три записки.{' '}
            <TransitionLink href="/play" className="font-semibold underline">Поиграть вместе</TransitionLink>
          </p>
        </details>
      </section>
    </div>
  )
}
