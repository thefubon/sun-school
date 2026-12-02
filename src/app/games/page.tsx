import { TransitionLink } from '@/components/ui/TransitionLink'
import { Forward } from '@/components/ui/icons'
import { newGames } from '@/data/games'
import { pagesSeo } from '@/data/seo'
import { createMetadata } from '@/lib/metadata'
import { SiteImage } from '@/components/ui/SiteImage'
import { T } from '@/components/ui/T'
import { nbsp } from '@/utils/nbsp'

export const metadata = createMetadata(pagesSeo.games)

const cards = [
  ...newGames.map(game => ({ ...game, href: `/games/${game.slug}` })),
  {
    href: '/play', title: 'Бюро находок', topic: 'Загадки', art: '🧸',
    description: 'Прочитай записки вместе со взрослым и верни игрушкам пропажи.',
    color: 'bg-[#fff1be]',
  },
]

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 md:py-9">
      <header className="flex items-center justify-between gap-2 overflow-hidden rounded-[2rem] bg-[#ede6fc] px-5 sm:px-10">
        <div className="py-8">
          <h1 className="text-display font-extrabold leading-none tracking-tight">Игровая комната</h1>
          <p className="mt-3 max-w-md text-base sm:text-lead"><T>Поиграйте вместе. Кто быстрее найдёт пару, посчитает яблоки или узнает лисёнка по-английски?</T></p>
        </div>
        <SiteImage src="/assets/images/game-room-reader.webp" alt="Мальчик с книгой и кубиками приглашает поиграть"
          sizes="(max-width: 800px) 32vw, 256px" fetchPriority="high" className="w-[32%] max-w-64 shrink-0 self-end object-contain" />
      </header>
      <section aria-label="Выбор игры" className="my-5 grid gap-3 sm:grid-cols-2 md:my-7 md:gap-5">
        {cards.map(game => (
          <TransitionLink key={game.href} href={game.href}
            className={`group flex items-center gap-3 rounded-3xl p-5 text-sun-dark focus-visible:outline-2 sm:gap-5 sm:p-6 ${game.color}`}>
            <span aria-hidden="true" className="shrink-0 text-4xl sm:text-5xl">{game.art}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-sun-muted">{game.topic}</p>
              <h2 className="text-h3 font-extrabold leading-tight tracking-tight group-hover:underline">{nbsp(game.title)}</h2>
              <p className="mt-1 text-sm leading-snug sm:text-base">{nbsp(game.description)}</p>
            </div>
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-white"><Forward className="size-4" /></span>
          </TransitionLink>
        ))}
      </section>
    </div>
  )
}
