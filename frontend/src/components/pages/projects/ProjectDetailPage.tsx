import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Code2, ExternalLink } from 'lucide-react'
import { serverGet, serverGetBySlug } from '@/lib/api'
import type { Project } from '@/lib/types'
import { DetailHero, DetailSection } from '@/components/shared/DetailHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Frame3D } from '@/components/visual/Frame3D'
import { TiltCard } from '@/components/visual/TiltCard'
import ProjectCard from './ProjectCard'

export async function getPageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await serverGetBySlug<Project>('projects', slug)
  return { title: project ? `${project.title} — Projects` : 'Project', description: project?.description }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await serverGetBySlug<Project>('projects', slug)
  if (!project) notFound()

  const all = await serverGet<Project[]>('/projects')
  const related = [
    ...all.filter((item) => item.slug !== project.slug && item.tags?.some((tag) => project.tags?.includes(tag))),
    ...all.filter((item) => item.slug !== project.slug && !item.tags?.some((tag) => project.tags?.includes(tag))),
  ].slice(0, 3)
  const facts = [
    ['Client', project.client],
    ['My role', project.role],
    ['Duration', project.duration],
    ['Completed', project.completedAt],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]))

  return (
    <>
      <DetailHero
        back={{ href: '/projects', label: 'Projects' }}
        kicker={project.featured ? 'Featured case study' : 'Case study'}
        title={project.title}
        lead={<p>{project.description}</p>}
        meta={project.tags?.map((tag) => <span key={tag} className="sx-chip">{tag}</span>)}
        actions={(project.liveUrl || project.repoUrl) && (
          <>
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary"><ExternalLink size={16} aria-hidden="true" /> Visit live site</a>}
            {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost"><Code2 size={16} aria-hidden="true" /> View source</a>}
          </>
        )}
        visual={
          <Frame3D src={project.image} alt={`${project.title} preview`} chips={project.techStack ?? []}>
            <div className="home-image-placeholder" aria-hidden="true"><span>{project.title}</span></div>
          </Frame3D>
        }
      />

      <div className={`container-x dx-body ${facts.length ? 'has-aside' : ''}`}>
        <div>
          {project.longDescription && (
            <DetailSection kicker="Overview" title="The project">
              <p className="dx-prose">{project.longDescription}</p>
            </DetailSection>
          )}

          {(project.techStack?.length ?? 0) > 0 && (
            <DetailSection kicker="Stack" title="Built with">
              <div className="sx-chips">{project.techStack?.map((tool) => <span key={tool} className="sx-chip">{tool}</span>)}</div>
            </DetailSection>
          )}

          {(project.gallery?.length ?? 0) > 0 && (
            <DetailSection kicker="Gallery" title="Screens and details">
              <div className="dx-gallery">
                {project.gallery?.map((image, index) => (
                  <TiltCard key={`${image}-${index}`}>
                    <figure><img className="dx-gallery-img" src={image} alt={`${project.title} screenshot ${index + 1}`} loading="lazy" /></figure>
                  </TiltCard>
                ))}
              </div>
            </DetailSection>
          )}

          {!project.longDescription && !(project.techStack?.length) && !(project.gallery?.length) && (
            <DetailSection title="More details coming soon">
              <p className="dx-prose">A full write-up for this project is being prepared. Get in touch if you would like a walkthrough.</p>
            </DetailSection>
          )}
        </div>

        {facts.length > 0 && (
          <aside className="dx-aside" aria-label="Project facts">
            <div className="sx-card">
              <p className="sx-kicker">At a glance</p>
              <dl className="dx-facts mt-5">
                {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
            <div className="sx-card">
              <h3 className="!mt-0">Want something similar?</h3>
              <p>I can help you plan, build, and launch it.</p>
              <Link href="/contact" className="btn btn-primary btn-sm mt-4">Start a project <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </aside>
        )}
      </div>

      {related.length > 0 && (
        <section className="dx-related">
          <div className="container-x">
            <SectionIntro kicker="Keep exploring" title="More projects" />
            <div className="grid sx-grid sx-grid-3">
              {related.map((item) => <ProjectCard key={item._id} project={item} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
