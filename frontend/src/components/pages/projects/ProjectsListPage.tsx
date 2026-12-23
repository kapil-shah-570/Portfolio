import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { serverGet } from '@/lib/api'
import type { Project } from '@/lib/types'
import { dateRank, formatDate } from '@/lib/format'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { CtaBand } from '@/components/shared/CtaBand'
import { ProjectCarousel3D } from '@/components/visual/ProjectCarousel3D'
import { TiltCard } from '@/components/visual/TiltCard'
import ProjectsGrid from './ProjectsGrid'

export default async function ProjectsListPage() {
  const projects = await serverGet<Project[]>('/projects')
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
  const spotlight = ordered.find((p) => p.featured)
  // Newest first: completion date, then when it was added to the CMS.
  const newest = [...projects].sort((a, b) => dateRank(b.completedAt) - dateRank(a.completedAt) || (b.createdAt ?? '').localeCompare(a.createdAt ?? ''))
  const latest = newest.slice(0, 4).flatMap((p) => [p.image, ...(p.gallery ?? [])]
    .filter((src): src is string => Boolean(src?.trim()))
    .slice(0, 3)
    .map((src) => ({ src, title: p.title, slug: p.slug, when: p.completedAt ? formatDate(p.completedAt) : undefined })))
    .slice(0, 8)
  const technologies = new Set(projects.flatMap((p) => [...(p.techStack ?? []), ...(p.tags ?? [])]))

  return (
    <>
      <CollectionHero
        id="projects-heading"
        kicker="Portfolio"
        title={<>Projects built with <span className="sx-gradient-text">care and craft.</span></>}
        text="Case studies from web apps, mobile apps, and websites: the problem, the approach, and what shipped."
        stats={[
          { value: String(projects.length), label: 'Projects' },
          { value: String(projects.filter((p) => p.featured).length), label: 'Featured' },
          { value: String(technologies.size), label: 'Technologies' },
        ]}
        visual={<ProjectCarousel3D projects={ordered.map((p) => ({ slug: p.slug, title: p.title, image: p.image, featured: p.featured }))} latest={latest} />}
      />

      <section className="sx-section sx-section-tight">
        <div className="container-x">
          {spotlight && (
            <TiltCard>
              <Link href={`/projects/${spotlight.slug}`} className="sx-card-link">
                <article className="sx-card cx-spotlight">
                  <div className="cx-spotlight-media">
                    {spotlight.image
                      ? <img src={spotlight.image} alt="" />
                      : <div className="home-image-placeholder" aria-hidden="true"><span>{spotlight.title}</span></div>}
                  </div>
                  <div>
                    <p className="sx-kicker">Spotlight</p>
                    <h2>{spotlight.title}</h2>
                    <p>{spotlight.longDescription?.split('\n')[0] || spotlight.description}</p>
                    {(spotlight.techStack?.length ?? 0) > 0 && (
                      <div className="sx-chips">{spotlight.techStack?.slice(0, 6).map((tech) => <span key={tech} className="sx-chip">{tech}</span>)}</div>
                    )}
                    <span className="btn btn-primary mt-7">Read the case study <ArrowRight size={16} aria-hidden="true" /></span>
                  </div>
                </article>
              </Link>
            </TiltCard>
          )}
          <ProjectsGrid projects={ordered} />
        </div>
      </section>

      <CtaBand title="Have a project like these in mind?" text="Tell me what you are building and I will suggest the right approach, stack, and timeline." />
    </>
  )
}
