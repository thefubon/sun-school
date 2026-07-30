import { GraduationCap, Briefcase, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { AnimatedSection, FadeIn } from '../components/ui/AnimatedSection'
import { SectionTitle } from '../components/ui/SectionTitle'
import { PageMeta } from '../components/seo/PageMeta'
import { teamMembers } from '../data/team'
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  pagesSeo,
} from '../data/seo'
import { T } from '../components/ui/T'

const colorStyles = {
  teal: 'border-sun-teal/30 bg-sun-teal-light/30',
  orange: 'border-sun-orange/30 bg-sun-orange-light/30',
  lavender: 'border-sun-lavender/30 bg-sun-lavender-light/30',
  green: 'border-sun-green/30 bg-sun-green-light/30',
}

const roleColors = {
  teal: 'text-sun-teal',
  orange: 'text-sun-orange',
  lavender: 'text-sun-lavender',
  green: 'text-sun-green',
}

export function TeamPage() {
  return (
    <>
      <PageMeta
        {...pagesSeo.team}
        jsonLd={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Главная', path: '/' },
            { name: 'Педагогический состав', path: '/team' },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-sun-green-light/40 via-white to-sun-lavender-light/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle
              badge="Команда"
              title="Педагогический состав"
              subtitle="Профессионалы с большим опытом и искренней любовью к детям — сердце Sun School."
              accent="green"
              headingLevel="h1"
            />
          </AnimatedSection>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pb-20 md:px-6 lg:px-8">
        {teamMembers.map((member, index) => (
          <FadeIn key={member.id} delay={index * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              className={`overflow-hidden rounded-[2rem] border-2 bg-white shadow-sm transition-shadow hover:shadow-xl ${colorStyles[member.color]}`}
            >
              <div className="grid gap-0 lg:grid-cols-5">
                <div
                  className={`relative overflow-hidden lg:col-span-2 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full min-h-[300px] w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-2 shadow-lg backdrop-blur-sm">
                    <span className={`text-body font-bold ${roleColors[member.color]}`}>
                      {member.role}
                    </span>
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-center p-8 lg:col-span-3 lg:p-10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  <h2 className="fl-text-xl/3xl font-extrabold text-sun-dark">
                    {member.name}
                  </h2>

                  <div className="mt-6">
                    <div className="mb-3 flex items-center gap-2 font-bold text-sun-dark">
                      <GraduationCap className="h-5 w-5 text-sun-teal" />
                      <T>Образование</T>
                    </div>
                    <ul className="space-y-2">
                      {member.education.map((edu) => (
                        <li
                          key={edu}
                          className="flex gap-2 text-body leading-relaxed text-sun-muted"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-teal" />
                          {edu}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {member.experience && (
                    <div className="mt-6">
                      <div className="mb-2 flex items-center gap-2 font-bold text-sun-dark">
                        <Briefcase className="h-5 w-5 text-sun-orange" />
                        <T>Опыт работы</T>
                      </div>
                      <p className="text-body leading-relaxed text-sun-muted">
                        {member.experience}
                      </p>
                    </div>
                  )}

                  {member.about && (
                    <div className="mt-6 rounded-2xl bg-white/70 p-5">
                      <div className="mb-2 flex items-center gap-2 font-bold text-sun-dark">
                        <Quote className="h-5 w-5 text-sun-lavender" />
                        <T>О себе</T>
                      </div>
                      <p className="text-body italic leading-relaxed text-sun-muted">
                        {member.about}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          </FadeIn>
        ))}
      </div>
    </>
  )
}
