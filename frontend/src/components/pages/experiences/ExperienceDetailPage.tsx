import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { serverGet, serverGetBySlug } from '@/lib/api'
import type { Experience } from '@/lib/types'
import { DetailHero, DetailSection } from '@/components/shared/DetailHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Frame3D } from '@/components/visual/Frame3D'
import { TiltCard } from '@/components/visual/TiltCard'
import ExperienceCard, { experiencePeriod } from './ExperienceCard'

export async function getPageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const experience = await serverGetBySlug<Experience>('experiences', slug)
  return { title: experience ? `${experience.title} at ${experience.company}` : 'Experience', description: experience?.summary }
}

export default async function ExperienceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const experience = await serverGetBySlug<Experience>('experiences', slug)
  if (!experience) notFound()

  const related = (await serverGet<Experience[]>('/experiences')).filter((item) => item.slug !== experience.slug).slice(0, 3)
  const period = experiencePeriod(experience)
  const facts = [
    ['Company', experience.company],
    ['Location', experience.location],
    ['Period', period],
    ['Employment', experience.type],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]))

  return (
    <>
      <DetailHero
        back={{ href: '/experiences', label: 'Experience' }}
        kicker={<>{experience.current && <span className="status-dot" aria-hidden="true" />}{experience.current ? 'Current role' : `${experience.type || 'Past'} role`}</>}
        title={experience.title}
        lead={
          <p>
            {experience.companyUrl
              ? <a href={experience.companyUrl} target="_blank" rel="noreferrer">{experience.company}</a>
              : experience.company}
            {experience.location ? ` · ${experience.location}` : ''}
          </p>
        }
        meta={<><span className="sx-chip">{period}</span>{experience.type && <span className="sx-chip">{experience.type}</span>}</>}
        actions={experience.companyUrl && (
          <a href={experience.companyUrl} target="_blank" rel="noreferrer" className="btn btn-ghost"><ExternalLink size={16} aria-hidden="true" /> Company website</a>
        )}
        visual={
          <Frame3D src={experience.companyLogo} alt={`${experience.company} logo`} contain chips={experience.techStack ?? []}>
            <div className="cert-placeholder" aria-hidden="true">
              <span className="text-7xl font-extrabold text-[var(--foreground)]">{experience.company.slice(0, 1)}</span>
              <strong>{experience.company}</strong>
              <span>{period}</span>
            </div>
          </Frame3D>
        }
      />

      <div className="container-x dx-body has-aside">
        <div>
          {(experience.summary || experience.description) && (
            <DetailSection kicker="Overview" title="About the role">
              {experience.summary && <p className="dx-prose !text-[var(--foreground)] mb-4">{experience.summary}</p>}
              {experience.description && <p className="dx-prose">{experience.description}</p>}
            </DetailSection>
          )}

          {(experience.responsibilities?.length ?? 0) > 0 && (
            <DetailSection kicker="Day to day" title="Responsibilities">
              <ol className="dx-list">
                {experience.responsibilities?.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}
              </ol>
            </DetailSection>
          )}

          {(experience.achievements?.length ?? 0) > 0 && (
            <DetailSection kicker="Impact" title="Key achievements">
              <div className="grid sx-grid sx-grid-2 !mt-0">
                {experience.achievements?.map((item) => (
                  <TiltCard key={item}>
                    <div className="sx-card"><span className="sx-icon" aria-hidden="true">↗</span><p>{item}</p></div>
                  </TiltCard>
                ))}
              </div>
            </DetailSection>
          )}

          {(experience.techStack?.length ?? 0) > 0 && (
            <DetailSection kicker="Toolkit" title="Tools & technologies">
              <div className="sx-chips">{experience.techStack?.map((tool) => <span key={tool} className="sx-chip">{tool}</span>)}</div>
            </DetailSection>
          )}
        </div>

        <aside className="dx-aside" aria-label="Role facts">
          <div className="sx-card">
            <p className="sx-kicker">At a glance</p>
            <dl className="dx-facts mt-5">
              {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
          <div className="sx-card">
            <h3 className="!mt-0">Hiring?</h3>
            <p>I bring the same care to every team I join.</p>
            <Link href="/contact" className="btn btn-primary btn-sm mt-4">Get in touch <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="dx-related">
          <div className="container-x">
            <SectionIntro kicker="Career" title="Other roles" />
            <div className="grid sx-grid sx-grid-3">
              {related.map((item) => <TiltCard key={item._id}><ExperienceCard experience={item} /></TiltCard>)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
