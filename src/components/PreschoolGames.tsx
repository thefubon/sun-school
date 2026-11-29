'use client'

import { useEffect, useRef, useState } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { nbsp } from '@/utils/nbsp'

const action = 'mt-4 rounded-full bg-sun-dark px-6 py-3 font-bold text-white'
const choice = 'rounded-2xl border-2 bg-white p-3 font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-5'

const counting = [
  { left: 1, right: 2, options: [2, 3, 4] },
  { left: 2, right: 2, options: [4, 3, 5] },
  { left: 3, right: 2, options: [6, 4, 5] },
  { left: 4, right: 2, options: [5, 6, 7] },
]

const creatures = [
  { word: 'fox', label: 'Лиса', icon: '🦊' },
  { word: 'cat', label: 'Кошка', icon: '🐱' },
  { word: 'frog', label: 'Лягушка', icon: '🐸' },
  { word: 'lion', label: 'Лев', icon: '🦁' },
]
const animalOptions = [[1, 0, 3], [1, 2, 0], [3, 0, 2], [2, 3, 1]]

function Finish({ message, restart }: { message: string; restart: () => void }) {
  return (
    <div className="rounded-3xl bg-white p-6 text-center sm:p-10">
      <span aria-hidden="true" className="text-5xl">🌟</span>
      <h2 className="mt-3 text-h2 font-extrabold" role="status">{nbsp(message)}</h2>
      <button className={action} onClick={restart}>{nbsp('Сыграть ещё раз')}</button>
      <div className="mt-4"><TransitionLink href="/games" className="font-bold underline">{nbsp('Выбрать другую игру')}</TransitionLink></div>
    </div>
  )
}

function SayWord({ word }: { word: string }) {
  const [unavailable, setUnavailable] = useState(false)
  const speaking = useRef<SpeechSynthesisUtterance | null>(null)

  function stop() {
    if (!speaking.current) return
    speaking.current.onerror = null
    speaking.current = null
    window.speechSynthesis.cancel()
  }

  useEffect(() => stop, [])

  function speak() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setUnavailable(true)
      return
    }
    stop()
    const voice = new SpeechSynthesisUtterance(word)
    voice.lang = 'en-GB'
    voice.rate = 0.8
    voice.onerror = () => setUnavailable(true)
    speaking.current = voice
    window.speechSynthesis.speak(voice)
  }

  return (
    <div className="mt-2">
      <button onClick={speak} className="rounded-full bg-white px-4 py-2 font-bold">♪ Послушать слово</button>
      {unavailable && <p role="status" className="mt-2 text-sm">{nbsp('Прочитайте слово вместе со взрослым.')}</p>}
    </div>
  )
}

export function AnimalAndAppleGame({ mode }: { mode: 'count' | 'animals' }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const isCount = mode === 'count'
  const total = isCount ? counting.length : creatures.length

  function move(next: number) {
    setPicked(null)
    setIndex(next)
  }

  if (index === total) {
    return <Finish message={nbsp(isCount ? 'Все яблоки посчитаны!' : 'Ты узнал всех зверей!')} restart={() => move(0)} />
  }

  const basket = counting[index]
  const animal = creatures[index]
  const options = isCount
    ? basket.options.map(n => ({ label: String(n), icon: '' }))
    : animalOptions[index].map(i => creatures[i])
  const answer = isCount ? String(basket.left + basket.right) : animal.label
  const correct = picked === answer
  const reply = nbsp(correct
    ? (isCount ? `Верно! ${basket.left} + ${basket.right} = ${answer}.` : `Верно! ${animal.word} — ${animal.label.toLowerCase()}.`)
    : (isCount ? 'Посчитай яблоки в обеих корзинках ещё раз.' : 'Это другой зверь. Попробуй ещё раз!'))

  return (
    <section aria-label={isCount ? 'Игра на счёт' : 'Игра на английские слова'}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-bold" aria-live="polite">{nbsp(`Задание ${index + 1} из ${total}`)}</span>
        <progress aria-label="Решено заданий" max={total} value={index + Number(correct)} className="h-3 w-24 accent-sun-teal-dark" />
      </div>
      <div className="rounded-3xl bg-white p-5 text-center sm:p-8">
        <h2 className="text-h3 font-extrabold">{nbsp(isCount ? 'Сколько всего яблок?' : 'Какой зверь спрятался в слове?')}</h2>
        {isCount ? (
          <div className="my-5 flex items-center justify-center gap-2 text-3xl sm:gap-5 sm:text-4xl">
            <span aria-label={`Красных яблок: ${basket.left}`} role="img" className="max-w-24 rounded-2xl bg-red-50 p-2 leading-snug"> {'🍎'.repeat(basket.left)} </span>
            <span>+</span>
            <span aria-label={`Зелёных яблок: ${basket.right}`} role="img" className="max-w-24 rounded-2xl bg-green-50 p-2 leading-snug"> {'🍏'.repeat(basket.right)} </span>
          </div>
        ) : (
          <div className="my-5 rounded-2xl bg-sun-cream py-4">
            <strong lang="en" className="text-4xl">{animal.word}</strong>
            <SayWord key={animal.word} word={animal.word} />
          </div>
        )}
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {options.map(({ label, icon }) => (
            <button key={label} onClick={() => { if (!correct) setPicked(label) }}
              aria-disabled={correct} className={`${choice} ${picked === label ? 'border-sun-dark' : 'border-gray-200 hover:border-sun-lavender'}`}>
              {icon && <span aria-hidden="true" className="mb-2 block text-3xl sm:text-4xl">{icon}</span>}
              <span className={isCount ? 'text-3xl' : 'text-sm sm:text-base'}>{label}</span>
            </button>
          ))}
        </div>
        <p role="status" className="mt-4 min-h-6 font-semibold">{picked !== null && reply}</p>
        {correct && <button className={action} onClick={() => move(index + 1)}>{nbsp(index + 1 === total ? 'Завершить игру' : 'Следующее задание')}</button>}
      </div>
    </section>
  )
}

const pairs = [
  { picture: '🦋', label: 'Бабочка' },
  { picture: '🐢', label: 'Черепаха' },
  { picture: '🐠', label: 'Рыбка' },
]

function shuffleDeck() {
  const deck = pairs.flatMap((_, i) => [i, i])
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export function PicturePairs() {
  const [deck, setDeck] = useState<number[]>([])
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [message, setMessage] = useState('')

  function start() {
    setDeck(shuffleDeck())
    setOpen([])
    setMatched([])
    setMessage(nbsp('Открой первую карточку.'))
  }

  function flip(i: number) {
    if (open.length === 2 || open.includes(i) || matched.includes(deck[i])) return
    if (open.length === 0) {
      setOpen([i])
      setMessage(nbsp('Теперь открой вторую.'))
    } else if (deck[open[0]] === deck[i]) {
      setMatched([...matched, deck[i]])
      setOpen([])
      setMessage(nbsp('Есть пара! Открой следующую карточку.'))
    } else {
      setOpen([...open, i])
      setMessage(nbsp('Картинки разные. Запомни, где они лежат.'))
    }
  }

  if (matched.length === pairs.length) return <Finish message={nbsp('Все три пары найдены!')} restart={start} />
  if (!deck.length) return (
    <div className="rounded-3xl bg-white p-6 text-center">
      <p className="text-4xl" aria-hidden="true">🦋 🐢 🐠</p>
      <p className="mt-4 text-lg font-bold">{nbsp('У каждой картинки есть двойник. Найди все три пары!')}</p>
      <button className={action} onClick={start}>Перемешать и начать</button>
    </div>
  )
  return (
    <section aria-label="Парные картинки">
      <p className="mb-4 font-bold">{nbsp(`Найдено пар: ${matched.length} из ${pairs.length}`)}</p>
      <div className="grid grid-cols-3 gap-3">
        {deck.map((value, i) => {
          const found = matched.includes(value)
          const visible = found || open.includes(i)
          return (
            <button key={i} onClick={() => flip(i)} aria-disabled={visible || open.length === 2}
              aria-label={`Карточка ${i + 1}, ${visible ? pairs[value].label : 'закрыта'}${found ? ', пара найдена' : ''}`}
              className={`${choice} aspect-square text-4xl sm:text-5xl ${found ? 'border-sun-teal-dark' : 'border-white'}`}>
              <span aria-hidden="true">{visible ? pairs[value].picture : '?'}</span>
            </button>
          )
        })}
      </div>
      <p role="status" className="mt-4 font-semibold">{message}</p>
      {open.length === 2 && <button className={action} onClick={() => { setOpen([]); setMessage(nbsp('Открой ещё две карточки.')) }}>{nbsp('Закрыть и попробовать ещё')}</button>}
    </section>
  )
}
