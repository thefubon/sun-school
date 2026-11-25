'use client'

import { Briefcase, GraduationCap, Quote } from '@/components/ui/icons'
import { motion } from 'framer-motion'
import { AnimatedSection, FadeIn } from '@/components/ui/AnimatedSection'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { teamMembers } from '@/data/team'
import { LazyImage } from '@/components/ui/LazyImage'
import { T } from '@/components/ui/T'

const roleColors = {
  teal: 'text-sun-teal',
  orange: 'text-sun-orange',
  lavender: 'text-sun-lavender',
  green: 'text-sun-green',
}

export function TeamPage() {
  return (
    <section className="bg-gradient-to-b from-sun-green-light/50 via-sun-cream to-sun-lavender-light/35 py-8 md:py-16 lg:py-20">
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

        <div className="mt-10 space-y-10 md:mt-14">
          {teamMembers.map((member, index) => (
            <FadeIn key={member.id} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -4 }}
                className="overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-foreground/5 ring-1 ring-foreground/5 transition-shadow"
              >
                <div className="grid gap-0 lg:grid-cols-5 lg:items-stretch">
                  <div
                    className={`relative lg:col-span-2 lg:min-h-[520px] ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <div className="relative aspect-[3/4] min-h-[360px] overflow-hidden sm:min-h-[400px] lg:absolute lg:inset-0 lg:aspect-auto lg:min-h-[520px]">
                      <LazyImage
                        src={member.image}
                        alt={member.name}
                        priority={index === 0}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        className="absolute inset-0 size-full"
                        imageClassName="object-cover object-[center_20%]"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div className="absolute bottom-4 left-4 rounded-2xl bg-white px-4 py-2 shadow-xl shadow-foreground/5 ring-1 ring-foreground/5">
                        <span className={`text-body font-bold ${roleColors[member.color]}`}>
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`flex flex-col justify-center px-6 pt-9 pb-7 sm:p-8 lg:col-span-3 lg:p-10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                  >
                    <h2 className="text-title-xl font-extrabold text-sun-dark">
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
                      <div className="mt-6 rounded-2xl bg-sun-cream/80 p-5 ring-1 ring-foreground/5">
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
      </div>
    </section>
  )
}
