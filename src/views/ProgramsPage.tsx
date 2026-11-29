import {
  BookMarked,
  CheckCircle,
  Clock,
  FileText,
  Target,
  Users,
} from '@/components/ui/icons'
import { LazyImage } from '@/components/ui/LazyImage'
import { AnimatedSection, FadeIn } from '@/components/ui/AnimatedSection'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Button } from '@/components/ui/Button'
import { englishProgram } from '@/data/programs'
import { T } from '@/components/ui/T'
import { nbspDeep } from '@/utils/nbsp'

export function ProgramsPage() {
  const program = englishProgram
  const taskBlocks = nbspDeep([
    { title: 'Обучающие задачи', key: 'learning' as const },
    { title: 'Развивающие задачи', key: 'development' as const },
    { title: 'Воспитательные задачи', key: 'upbringing' as const },
  ])

  return (
    <>
      <section className="relative overflow-x-hidden bg-gradient-to-br from-sun-orange-light/40 via-white to-sun-teal-light/30 py-8 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              badge="Образование"
              title="Реализуемые образовательные программы"
              subtitle="Дополнительные общеобразовательные программы для детей дошкольного возраста."
              accent="orange"
              headingLevel="h1"
            />
          </AnimatedSection>
        </div>
      </section>

      <AnimatedSection className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-xl shadow-foreground/5">
          <div className="grid lg:grid-cols-5 lg:items-stretch">
            <div className="relative lg:col-span-2 lg:min-h-0">
              <div className="relative aspect-[4/3] min-h-[280px] overflow-hidden sm:aspect-[3/4] lg:absolute lg:inset-0 lg:aspect-auto lg:min-h-0">
                <LazyImage
                  src={program.heroImage}
                  alt={program.title}
                  priority
                  loading="eager"
                  fetchPriority="high"
                  className="absolute inset-0 size-full"
                  imageClassName="object-cover object-[center_20%]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-left text-white">
                  <p className="text-body font-semibold uppercase tracking-wider text-white/80">
                    {program.subtitle}
                  </p>
                  <h2 className="mt-3 text-title-xl font-extrabold sm:mt-2">{program.title}</h2>
                </div>
              </div>
            </div>

            <div className="space-y-6 px-6 pt-10 pb-8 sm:p-8 lg:col-span-3 lg:p-10">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: Users, label: 'Возраст', value: program.age },
                  { icon: Clock, label: 'Срок', value: program.duration },
                  { icon: BookMarked, label: 'Часы', value: program.hours },
                  { icon: Target, label: 'Уровень', value: program.level },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-sun-teal-light/50 p-4 text-center"
                  >
                    <stat.icon className="mx-auto mb-2 h-5 w-5 text-sun-teal" />
                    <p className="text-body text-sun-muted">{stat.label}</p>
                    <p className="text-body font-bold text-sun-dark">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="mb-3 text-h3 font-bold text-sun-dark sm:mb-2">Направленность</h3>
                <p className="text-body text-sun-muted">{program.direction}</p>
              </div>

              <div>
                <h3 className="mb-3 text-h3 font-bold text-sun-dark sm:mb-2">Цель программы</h3>
                <p className="text-body leading-relaxed text-sun-muted">{program.goal}</p>
              </div>

              <Button
                href="/documents/program-english-beginners.pdf"
                variant="primary"
                className="gap-2"
              >
                <FileText className="h-5 w-5 shrink-0" strokeWidth={2.25} />
                <T>Открыть программу (PDF)</T>
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-sun-teal-light p-6 md:p-8">
          <div className="max-w-2xl">
            <h2 className="text-h3 font-bold text-sun-dark">Как звучит задание по английскому?</h2>
            <p className="mt-2 text-sun-muted">
              «Мой мяч укатился! Поможешь найти ball?» В семейной игре ребёнок узнаёт слово
              по картинке, а взрослый читает записки от игрушек. Можно подсказать или поменяться ролями.
            </p>
          </div>
          <Button href="/play">Открыть «Бюро находок»</Button>
        </section>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {taskBlocks.map((block, i) => (
            <FadeIn key={block.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-foreground/5">
                <h3 className="mb-4 text-h3 font-bold text-sun-dark">{block.title}</h3>
                <ul className="space-y-3">
                  {program.tasks[block.key].map((item) => (
                    <li key={item} className="flex gap-2 text-body text-sun-muted">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-sun-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <AnimatedSection className="mt-16">
          <h3 className="mb-6 text-h2 font-extrabold text-sun-dark">
            <T>Тематический план</T>
          </h3>
          <div className="overflow-hidden rounded-3xl border border-gray-100">
            <table className="w-full text-left text-body">
              <thead className="bg-sun-teal-light/60">
                <tr>
                  <th className="px-6 py-4 font-bold text-sun-dark">№</th>
                  <th className="px-6 py-4 font-bold text-sun-dark">Тема</th>
                  <th className="px-6 py-4 font-bold text-sun-dark">Часы</th>
                </tr>
              </thead>
              <tbody>
                {program.topics.map((topic, i) => (
                  <tr
                    key={topic.name}
                    className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}
                  >
                    <td className="px-6 py-3 text-sun-muted">{i + 1}</td>
                    <td className="px-6 py-3 font-medium text-sun-dark">
                      {topic.name}
                    </td>
                    <td className="px-6 py-3 text-sun-teal">{topic.hours}</td>
                  </tr>
                ))}
                <tr className="bg-sun-orange-light/40 font-bold">
                  <td className="px-6 py-4" colSpan={2}>
                    <T>Итого</T>
                  </td>
                  <td className="px-6 py-4 text-sun-orange">72</td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="rounded-3xl bg-sun-lavender-light/40 p-8">
              <h3 className="mb-4 text-h3 font-bold text-sun-dark">
                <T>Ожидаемые результаты</T>
              </h3>
              <ul className="space-y-3">
                {program.results.map((result) => (
                  <li key={result} className="flex gap-2 text-body text-sun-muted">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-sun-lavender" />
                    {result}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-3xl bg-sun-green-light/40 p-8">
              <h3 className="mb-4 text-h3 font-bold text-sun-dark">
                <T>Методы обучения</T>
              </h3>
              <ul className="space-y-3">
                {program.methods.map((method) => (
                  <li key={method} className="flex gap-2 text-body text-sun-muted">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-sun-green" />
                    {method}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  )
}
