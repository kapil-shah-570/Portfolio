import { serverGet } from '@/lib/api'
import type { Experience } from '@/lib/types'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { CtaBand } from '@/components/shared/CtaBand'
import { ScrollTimeline } from '@/components/visual/ScrollTimeline'
import { Stairs3D } from '@/components/visual/Stairs3D'
import { TiltCard } from '@/components/visual/TiltCard'
import ExperienceCard, { experiencePeriod } from './ExperienceCard'

export default async function ExperiencesListPage() {
  const experiences = await serverGet<Experience[]>('/experiences')
  // Current roles first, then most recent start date.
  const sorted = [...experiences].sort((a, b) =>
    Number(Boolean(b.current)) - Number(Boolean(a.current)) || (b.startDate || '').localeCompare(a.startDate || ''))
  const companies = new Set(experiences.map((e) => e.company))
  const technologies = new Set(experiences.flatMap((e) => e.techStack ?? []))
  const steps = [...sorted].reverse().slice(-4).map((e) => e.startDate?.slice(0, 4) || e.title)

  return (
    <>
      <CollectionHero
        id="experience-heading"
        kicker="Career"
        title={<>Experience that <span className="sx-gradient-text">ships results.</span></>}
        text="The roles, teams, and products that shaped how I design, build, and deliver software."
        stats={[
          { value: String(experiences.length), label: 'Roles' },
          { value: String(companies.size), label: 'Companies' },
          { value: String(technologies.size), label: 'Technologies' },
        ]}
        visual={<Stairs3D steps={steps} />}
      />

      <section className="sx-section sx-section-tight">
        <div className="container-x">
          {sorted.length === 0 ? (
            <div className="cx-empty"><strong>Experience coming soon</strong><span>Roles and responsibilities will be listed here.</span></div>
          ) : (
            <ScrollTimeline className="xp-timeline">
              <span className="xp-line" aria-hidden="true" />
              <span className="xp-line-fill" aria-hidden="true" />
              <ol className="xp-list">
                {sorted.map((experience) => (
                  <li key={experience._id} className="xp-item" data-reveal>
                    <span className={`xp-dot ${experience.current ? 'is-current' : ''}`} aria-hidden="true" />
                    <span className="xp-date">{experiencePeriod(experience)}</span>
                    <TiltCard><ExperienceCard experience={experience} /></TiltCard>
                  </li>
                ))}
              </ol>
            </ScrollTimeline>
          )}
        </div>
      </section>

      <CtaBand title="Looking for a developer to join your team?" text="I am open to full-time roles and freelance engagements. Let’s talk about what you need." />
    </>
  )
}
