import { notFound } from 'next/navigation'
import { AnimalAndAppleGame, PicturePairs } from '@/components/PreschoolGames'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { newGames } from '@/data/games'
import { createMetadata } from '@/lib/metadata'
import { T } from '@/components/ui/T'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return newGames.map(({ slug }) => ({ slug }))
}

function findGame(slug: string) {
  return newGames.find(game => game.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const game = findGame((await params).slug)
  return createMetadata({ title: game.title, description: game.description, path: `/games/${game.slug}` })
}

export default async function GamePage({ params }: Props) {
  const game = findGame((await params).slug)
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:py-10">
      <TransitionLink href="/games" className="font-bold text-sun-muted underline underline-offset-4"><T>← Все игры</T></TransitionLink>
      <header className="mb-5 mt-5"><h1 className="text-display font-extrabold leading-tight tracking-tight">{game.title}</h1>
        <p className="mt-2 text-lead">{game.description}</p>
      </header>
      <div className={`rounded-[2rem] p-4 sm:p-7 ${game.color}`}>
        {game.slug === 'pairs' ? <PicturePairs /> : <AnimalAndAppleGame key={game.slug} mode={game.slug} />}
      </div>
    </div>
  )
}
