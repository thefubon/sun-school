import { TransitionLink } from '@/components/ui/TransitionLink'
import { LostAndFound } from '@/components/LostAndFound'
import { Button } from '@/components/ui/Button'
import { pagesSeo } from '@/data/seo'
import { createMetadata } from '@/lib/metadata'
import { T } from '@/components/ui/T'

export const metadata = createMetadata(pagesSeo.play)

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-16">
      <TransitionLink href="/games" className="mb-4 inline-block font-bold text-sun-muted underline underline-offset-4"><T>← Все игры</T></TransitionLink>
      <header className="mb-8 max-w-3xl md:mb-12">
        <h1 className="text-display font-extrabold tracking-tight">Бюро находок</h1>
        <p className="mt-4 max-w-2xl text-lead text-sun-muted">
          <T>У игрушек кое-что пропало. Прочитайте записку вслух, а ребёнок пусть выберет находку. Три записки, три английских слова и один очень рассеянный медвежонок.</T>
        </p>
      </header>
      <LostAndFound />
      <section className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-gray-200 pt-7">
        <div className="max-w-xl">
          <h2 className="text-h3 font-bold"><T>От игры к занятию</T></h2>
          <p className="mt-2 text-sun-muted">
            <T>Игрушки, цвета и счёт входят в программу английского Sun Lilia. Посмотрите, какие ещё темы дети осваивают через игры и короткие диалоги.</T>
          </p>
        </div>
        <Button href="/programs" variant="outline">Посмотреть программу</Button>
      </section>
    </div>
  )
}
