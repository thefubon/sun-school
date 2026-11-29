'use client'

import { useState } from 'react'
import { organization } from '@/data/organization'

const topics = [
  { label: 'Первые дни', question: 'Кто встретит ребёнка в первый день? Как вы знакомите его с группой, если он пока хочет побыть рядом со мной?' },
  { label: 'Стоимость', question: 'Сколько стоит подходящий нам формат? Что входит в эту сумму и как учитываются пропуски?' },
  { label: 'Распорядок', question: 'Как чередуются занятия, прогулки и отдых в группе нашего возраста? Когда можно приводить и забирать ребёнка?' },
  { label: 'Питание', question: 'Как организовано питание? С кем заранее обсудить особенности рациона ребёнка?' },
  { label: 'Английский', question: 'Как проходит занятие для начинающих? Что может делать ребёнок, пока ему хочется только слушать?' },
  { label: 'Свободные места', question: 'Есть ли места для ребёнка нашего возраста и когда можно прийти познакомиться с педагогом?' },
]

export function VisitQuestions() {
  const [selected, setSelected] = useState<string[]>([])
  const questions = topics.filter(topic => selected.includes(topic.label))
  const note = ['Мои вопросы в Sun School', organization.phone, organization.schedule.hours, '',
    ...questions.map((topic, i) => `${i + 1}. ${topic.question}`)].join('\n')

  return (
    <section className="grid gap-6 border-y border-gray-200 py-8 md:grid-cols-2 md:gap-12 md:py-12">
      <fieldset className="min-w-0">
        <legend className="text-h2 font-extrabold tracking-tight">О чём хотите спросить?</legend>
        <p className="mt-3 max-w-md text-sun-muted">Отметьте важные для вас темы. Готовый список можно скачать и взять на встречу.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {topics.map(({ label }) => (
            <label key={label} className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-300 px-4 py-3 text-sm font-semibold has-checked:border-sun-dark has-checked:bg-sun-teal-light">
              <input type="checkbox" checked={selected.includes(label)} className="size-4 accent-sun-dark"
                onChange={event => {
                  const checked = event.target.checked
                  setSelected(current => checked ? [...current, label] : current.filter(item => item !== label))
                }} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="rounded-3xl bg-sun-orange-light p-5 sm:p-8">
        <h3 className="text-h3 font-bold">Мои вопросы</h3>
        <p role="status" className="mt-2 text-sm text-sun-muted">
          {questions.length ? `Тем в списке: ${questions.length}` : 'Выберите первую тему — здесь появятся вопросы для разговора.'}
        </p>
        {questions.length > 0 && (
          <>
            <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-bold">
              {questions.map(topic => <li key={topic.label} className="pl-1">{topic.question}</li>)}
            </ol>
            <a download="Вопросы в Sun School.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(note)}`}
              className="mt-6 inline-flex rounded-full bg-sun-teal-dark px-5 py-3 font-semibold text-white">
              Скачать список
            </a>
          </>
        )}
      </div>
    </section>
  )
}
