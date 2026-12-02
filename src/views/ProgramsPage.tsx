import { GardenHero } from '@/components/ui/GardenHero'
import { LazyImage } from '@/components/ui/LazyImage'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { T } from '@/components/ui/T'
import { englishProgram as program } from '@/data/programs'
import { nbsp } from '@/utils/nbsp'

const tasks = [
  { key: 'learning', title: 'Обучающие задачи' },
  { key: 'development', title: 'Развивающие задачи' },
  { key: 'upbringing', title: 'Воспитательные задачи' },
] as const

export function ProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-5 sm:px-6 md:space-y-9 md:py-8">
      <GardenHero tone="lilac" title={program.title} description="На занятиях дети здороваются, называют игрушки и пробуют рассказать о себе. Новые слова закрепляем в играх, коротких диалогах и песнях." image="/assets/images/garden/lion.webp">
        <a href="#topics"><T>Что изучаем</T></a>
        <a href="/documents/program-english-beginners.pdf" target="_blank" rel="noopener noreferrer"><T>Программа в PDF</T></a>
      </GardenHero>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Возраст', value: program.age, color: 'bg-[#fff1c7]' },
          { label: 'Срок обучения', value: program.duration, color: 'bg-[#e8ddf8]' },
          { label: 'Объём', value: program.hours, color: 'bg-[#def4e7]' },
          { label: 'Уровень', value: program.level, color: 'bg-[#ffe4d2]' },
        ].map(stat => (
          <div key={stat.label} className={`rounded-3xl p-4 sm:p-6 ${stat.color}`}>
            <dt className="text-sm font-bold text-sun-muted">{stat.label}</dt>
            <dd className="mt-2 text-h3 font-extrabold leading-tight">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <section className="grid items-stretch gap-4 lg:grid-cols-[.85fr_1.15fr]">
        <LazyImage src={program.heroImage} alt="Занятие для дошкольников" className="min-h-56 rounded-3xl" imageClassName="object-cover object-[50%_30%]" sizes="(max-width: 1024px) 100vw, 43vw" />
        <div className="rounded-3xl bg-[#f7f5f9] p-6 sm:p-9">
          <h2 className="text-h2 font-extrabold tracking-tight">О программе</h2>
          <p className="mt-3">{nbsp(`${program.subtitle}. Направленность — ${program.direction.toLocaleLowerCase('ru')}.`)}</p>
          <h3 className="mt-4 font-extrabold">Цель программы</h3><p className="mt-1 text-sun-muted">{program.goal}</p>
          {tasks.map(task => (
            <details key={task.key} className="mt-3 rounded-xl bg-white px-4 py-2">
              <summary className="cursor-pointer py-1 font-bold">{task.title}</summary>
              <ul className="mb-2 list-disc space-y-2 pl-5">{program.tasks[task.key].map(text => <li key={text}>{text}</li>)}</ul>
            </details>
          ))}
        </div>
      </section>
      <section id="topics" className="scroll-mt-24">
        <h2 className="text-h2 font-extrabold tracking-tight">Тематический план</h2>
        <div className="mt-4 overflow-hidden rounded-3xl bg-[#faf9fc]">
          <table className="w-full text-left">
            <thead className="bg-[#ebe0f9]"><tr><th className="p-3 sm:px-6">№</th><th>Тема</th><th className="px-2">Часы</th></tr></thead>
            <tbody>{program.topics.map((topic, i) => (
              <tr key={topic.name} className="even:bg-white"><td className="p-3 text-sun-muted sm:px-6">{i + 1}</td><td className="py-2 pr-2">{topic.name}</td><td className="px-2">{topic.hours}</td></tr>
            ))}</tbody>
            <tfoot className="bg-[#fff1c7]"><tr><th colSpan={2} className="p-3 sm:px-6">Итого</th><td className="px-2 font-bold">{program.topics.reduce((sum, topic) => sum + topic.hours, 0)}</td></tr></tfoot>
          </table>
        </div>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        {[{ title: 'Ожидаемые результаты', list: program.results, color: 'bg-[#e4f5e9]' }, { title: 'Методы обучения', list: program.methods, color: 'bg-[#fff1de]' }].map(block => (
          <section key={block.title} className={`rounded-3xl p-6 sm:p-8 ${block.color}`}>
            <h2 className="text-h3 font-extrabold">{block.title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">{block.list.map(text => <li key={text}>{text}</li>)}</ul>
          </section>
        ))}
      </div>
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#f0e7fb] p-6">
        <div><h2 className="text-h3 font-extrabold"><T>Попробуйте задание дома</T></h2><p className="mt-1"><T>Читайте записки вместе с ребёнком и помогите медвежонку найти мяч.</T></p></div>
        <TransitionLink href="/play" className="rounded-full bg-sun-dark px-5 py-3 font-bold text-white">Открыть «Бюро находок»</TransitionLink>
      </section>
    </div>
  )
}
