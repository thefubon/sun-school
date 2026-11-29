'use client'

import { useState } from 'react'
import { Download } from '@/components/ui/icons'
import { visitTopics } from '@/data/visit-topics'
import { organization } from '@/data/organization'
import { T } from '@/components/ui/T'
import { nbsp } from '@/utils/nbsp'

export function VisitQuestions() {
  const [selected, setSelected] = useState<string[]>([])
  const questions = visitTopics.filter(topic => selected.includes(topic.label))
  const note = ['Мои вопросы в Sun Lilia', organization.phone, organization.schedule.hours, '',
    ...questions.map((topic, i) => `${i + 1}. ${topic.question}`)].join('\n')

  return (
    <section className="grid gap-5 rounded-[2rem] bg-[#e2f4e7] p-5 sm:p-8 md:grid-cols-2 md:gap-8">
      <fieldset className="min-w-0">
        <legend className="text-h2 font-extrabold tracking-tight"><T>О чём хотите спросить?</T></legend>
        <p className="mt-3 max-w-md text-sun-muted"><T>Отметьте важные для вас темы. Готовый список можно скачать и взять на встречу.</T></p>
        <div className="mt-5 flex flex-wrap gap-2">
          {visitTopics.map(({ label }) => (
            <label key={label} className="flex cursor-pointer items-center gap-2 rounded-full border border-transparent bg-white px-4 py-3 text-sm font-semibold has-checked:border-sun-dark has-checked:bg-brand-yellow motion-safe:transition-colors">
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
      <div className="rounded-3xl bg-white p-5 sm:p-8">
        <h3 className="text-h3 font-bold">Мои вопросы</h3>
        <p role="status" className="mt-2 text-sm text-sun-muted">
          {questions.length ? nbsp(`Тем в списке: ${questions.length}`) : nbsp('Выберите первую тему — здесь появятся вопросы для разговора.')}
        </p>
        {questions.length > 0 && (
          <>
            <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-bold">
              {questions.map(topic => <li key={topic.label} className="question-note pl-1">{topic.question}</li>)}
            </ol>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={`/visit/questions.pdf?topics=${questions.map(topic => topic.id).join(',')}`}
                download="Sun-Lilia-voprosy.pdf"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sun-dark px-5 py-3 font-bold text-white hover:bg-sun-teal-dark">
                <Download className="size-5" /> Скачать PDF
              </a>
              <a download="Вопросы в Sun Lilia.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(note)}`}
                className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-sun-muted underline underline-offset-4">
                Скачать список в TXT
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
