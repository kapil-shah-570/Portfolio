import Link from 'next/link'
import { ArrowUpRight, Code2, Globe, Sparkles } from 'lucide-react'
import { TiltCard } from '@/components/visual/TiltCard'
import type { Project } from '@/lib/types'
import { formatDate } from '@/lib/format'
import { ImageCycler } from '@/components/visual/ImageCycler'

/** Tech stack first; short tags only as a fallback (long tags read like slogans, not labels). */
export function projectTech(project: Project) {
  const tech = project.techStack?.length ? project.techStack : (project.tags ?? []).filter((tag) => tag.length <= 24)
  return tech.filter((value, index, all) => value && all.indexOf(value) === index)
}

const monogram = (title: string) => title.split(/[\s–-]+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase()

export default function ProjectCard({ project, index }: { project: Project; index?: number }) {
  const tech = projectTech(project)
  const shown = tech.slice(0, 4)
  const extra = tech.length - shown.length
  const completed = formatDate(project.completedAt)
  // Cover first, then the gallery: the card swaps through them while it is on screen.
  const images = [project.image, ...(project.gallery ?? [])].filter((src): src is string => Boolean(src?.trim()))

  return (
    <TiltCard>
      <Link href={`/projects/${project.slug}`} className="sx-card-link" aria-label={`${project.title}: view case study`}>
        <article className="sx-card pc-card">
          <div className="pc-media">
            <ImageCycler
              className="pc-cycler"
              images={images.map((src) => ({ src }))}
              interval={3600}
              delay={(index ?? 0) * 900}
              fallback={(
                <div className="pc-placeholder" aria-hidden="true">
                  <span className="pc-monogram">{monogram(project.title)}</span>
                  <span className="pc-placeholder-title">{project.title}</span>
                </div>
              )}
            />
            <span className="pc-shade" aria-hidden="true" />
            <div className="pc-badges">
              {project.featured && <span className="pc-badge is-accent"><Sparkles size={11} aria-hidden="true" /> Featured</span>}
              {project.liveUrl && <span className="pc-badge"><span className="pc-live-dot" aria-hidden="true" /> Live</span>}
            </div>
            <span className="pc-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
          </div>

          <div className="pc-body">
            <div className="pc-meta">
              {index !== undefined && <span className="pc-num">{String(index + 1).padStart(2, '0')}</span>}
              <span>{completed ? `Completed ${completed}` : 'Case study'}</span>
            </div>
            <h3 className="pc-title">{project.title}</h3>
            {project.description && <p className="pc-text line-clamp-2">{project.description}</p>}
            {shown.length > 0 && (
              <ul className="pc-tags" aria-label="Tech stack">
                {shown.map((item) => <li key={item}>{item}</li>)}
                {extra > 0 && <li className="is-more">+{extra}</li>}
              </ul>
            )}
            <div className="pc-footer">
              <span className="pc-cta">View case study <ArrowUpRight size={15} aria-hidden="true" /></span>
              <span className="pc-links" aria-hidden="true">
                {project.liveUrl && <span title="Live site"><Globe size={14} /></span>}
                {project.repoUrl && <span title="Source code"><Code2 size={14} /></span>}
              </span>
            </div>
          </div>
        </article>
      </Link>
    </TiltCard>
  )
}
