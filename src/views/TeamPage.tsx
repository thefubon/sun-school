import { GardenHero } from '@/components/ui/GardenHero'
import { LazyImage } from '@/components/ui/LazyImage'
import { T } from '@/components/ui/T'
import { teamMembers } from '@/data/team'

const surfaces = {
  lavender: 'bg-[#eee4fb]', teal: 'bg-[#e1f4e9]', orange: 'bg-[#ffeadc]', green: 'bg-[#fff1c3]',
}

export function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 md:py-8">
      <GardenHero tone="peach" title="Наши педагоги" description="Покажите ребёнку, кто встретит его в центре. Здесь можно познакомиться с командой и узнать об образовании каждого педагога." image="/assets/images/garden/teacher.webp">
        <a href="#profiles"><T>Познакомиться с командой</T></a>
      </GardenHero>
      <section id="profiles" aria-label="Педагогический состав" className="mt-5 grid scroll-mt-24 items-start gap-4 md:mt-8 lg:grid-cols-2 lg:gap-6">
        {teamMembers.map(member => (
          <article key={member.id} className={`overflow-hidden rounded-[1.8rem] ${surfaces[member.color]}`}>
            <div className="flex items-center gap-4 p-4 max-[439px]:flex-col max-[439px]:text-center sm:gap-5 sm:p-6">
              <LazyImage
                src={member.image}
                alt={member.name}
                className="aspect-[4/5] w-[40%] max-w-52 shrink-0 rounded-2xl max-[439px]:w-52"
                imageClassName="object-contain"
                sizes="(max-width: 439px) 208px, (max-width: 600px) 40vw, 208px"
              />
              <div className="min-w-0">
                <p className="mb-2 text-sm font-semibold text-sun-muted">{member.role}</p>
                <h2 className="text-h3 font-extrabold leading-tight tracking-tight">{member.name}</h2>
              </div>
            </div>
            <details className="group mx-4 mb-4 rounded-2xl bg-white/80 sm:mx-6 sm:mb-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-4 font-bold [&::-webkit-details-marker]:hidden">
                <T>О педагоге</T> <span aria-hidden="true" className="text-xl group-open:rotate-45 motion-safe:transition-transform">+</span>
              </summary>
              <div className="space-y-3 px-4 pb-5">
                <h3 className="font-extrabold">Образование</h3>
                <ul className="list-disc space-y-2 pl-5 text-sun-muted">{member.education.map(edu => <li key={edu}>{edu}</li>)}</ul>
                {member.experience && <><h3 className="font-extrabold">Опыт работы</h3><p>{member.experience}</p></>}
                {member.about && <><h3 className="font-extrabold">О себе</h3><blockquote>{member.about}</blockquote></>}
              </div>
            </details>
          </article>
        ))}
      </section>
    </div>
  )
}
