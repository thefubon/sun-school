'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { nbsp, nbspDeep } from '@/utils/nbsp'

const letters = nbspDeep([
  {
    sender: 'Медвежонок', stamp: '🐻', clue: 'Моя игрушка укатилась со двора! Вот английское слово на её коробке.',
    word: 'ball', hint: 'Моя пропажа отскакивает от пола. Иногда прямо под диван!',
    choices: [
      { picture: '🧸', name: 'Мишка', reply: 'Это мой портрет! А что можно бросить и поймать?' },
      { picture: '⚽', name: 'Мяч', found: true, reply: 'Мой мяч! Теперь ясно, почему диван подпрыгивал.' },
      { picture: '🚗', name: 'Машинка', reply: 'Машинка отлично катится, но у моего беглеца нет колёс.' },
    ],
  },
  {
    sender: 'Лисёнок', stamp: '🦊', clue: 'В моей коробке жили три карандаша. Потерялся один такого цвета…',
    word: 'red', hint: 'Так по-английски называют цвет спелой клубники.',
    choices: [
      { picture: '🟡', name: 'Жёлтый', reply: 'Этим я рисую солнышко. А каким нарисовать клубнику?' },
      { picture: '🔵', name: 'Синий', reply: 'Этим я нарисовал море. Для клубники нужен другой.' },
      { picture: '🔴', name: 'Красный', found: true, reply: 'Красный! Ура, теперь у моей клубники будет цвет. А то получался огурец.' },
    ],
  },
  {
    sender: 'Утёнок', stamp: '🦆', clue: 'Я потерял пуговицы от жилета. На пакетике было написано…',
    word: 'two', hint: 'Столько крыльев у утёнка. Покажите это число на пальцах!',
    choices: [
      { picture: '🔘 🔘', name: 'Две пуговицы', found: true, reply: 'Обе на месте! Теперь жилет застегнётся даже на очень важной утке.' },
      { picture: '🔘', name: 'Одна пуговица', reply: 'Одну пришили. А вторая петелька пока скучает!' },
      { picture: '🔘 🔘 🔘', name: 'Три пуговицы', reply: 'Здесь одна лишняя. Кажется, это запаска от пальто!' },
    ],
  },
])

export function LostAndFound() {
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const previousRound = useRef(round)
  const letter = letters[round]
  const answer = picked === null ? undefined : letter?.choices[picked]

  useEffect(() => {
    if (round !== previousRound.current) heading.current?.focus()
    previousRound.current = round
  }, [round])

  function goToRound(next: number) {
    setPicked(null)
    setRound(next)
  }

  if (!letter) {
    return (
      <section className="rounded-[2rem] bg-sun-teal-light p-6 sm:p-12">
        <p aria-hidden="true" className="text-5xl">🐻 🦊 🦆</p>
        <h2 ref={heading} tabIndex={-1} className="mt-6 scroll-mt-24 text-h2 font-bold">{nbsp('Все находки дома!')}</h2>
        <p className="mt-3 max-w-xl text-lead">
          {nbsp('Теперь очередь взрослого искать. Пусть ребёнок спрячет мяч и даст вам подсказку. Можно шёпотом, чтобы медвежонок не нашёл его первым.')}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => goToRound(0)}>Сыграть ещё раз</Button>
          <Button variant="white" href="/visit">Познакомиться с центром</Button>
        </div>
      </section>
    )
  }

  return (
    <section aria-label="Семейная игра" className="overflow-hidden rounded-[2rem] bg-sun-teal-light p-4 sm:p-8 lg:p-10">
      <div className="grid items-start gap-6 md:grid-cols-[1fr_1.45fr] lg:gap-12">
        <div key={round} className="relative rounded-2xl bg-white p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-gray-300 pb-4">
            <p className="text-sm font-semibold">{nbsp(`Записка ${round + 1} из ${letters.length}`)}</p>
            <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-sun-orange-light text-4xl">{letter.stamp}</span>
          </div>
          <h2 ref={heading} tabIndex={-1} className="mt-4 scroll-mt-24 text-h3 font-bold">{letter.sender} пишет</h2>
          <p className="mt-2 text-sun-muted">{letter.clue}</p>
          <p lang="en" className="my-2 text-5xl font-extrabold tracking-tight md:text-6xl">{letter.word}</p>
          <details className="mt-5 border-t border-gray-200 pt-3">
            <summary className="cursor-pointer py-1 font-semibold underline underline-offset-4">Нужна подсказка?</summary>
            <p className="mt-2 text-sun-muted">{letter.hint}</p>
          </details>
        </div>
        <div className="md:py-5">
          <h3 className="mb-4 text-h3 font-bold">{nbsp('Какую находку вернём?')}</h3>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {letter.choices.map((choice, i) => (
              <button key={choice.name} type="button" aria-disabled={Boolean(answer?.found)}
                onClick={() => { if (!answer?.found) setPicked(i) }}
                className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-36 ${picked === i ? 'border-sun-dark bg-sun-orange-light' : 'border-transparent bg-white hover:border-sun-teal-dark'}`}>
                <span aria-hidden="true" className={round === 2 ? 'text-lg sm:text-2xl' : 'text-4xl sm:text-5xl'}>{choice.picture}</span>
                <span className="text-sm font-semibold sm:text-base">{choice.name}</span>
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 max-w-md font-medium">{answer?.reply}</p>
          {answer?.found && (
            <div className="mt-4">
              <Button variant="secondary" onClick={() => goToRound(round + 1)}>
                {round + 1 === letters.length ? 'Завершить игру' : 'Следующая записка'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
