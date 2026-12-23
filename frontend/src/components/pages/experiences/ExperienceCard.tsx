import Link from 'next/link'
import type { Experience } from '@/lib/types'

export const experiencePeriod = (e: Experience) => `${e.startDate} — ${e.current ? 'Present' : e.endDate || 'Present'}`

export function CompanyLogo({ experience }: { experience: Experience }) {
  return (
    <span className="xp-logo" aria-hidden="true">
      {experience.companyLogo ? <img src={experience.companyLogo} alt="" /> : experience.company.slice(0, 1)}
    </span>
  )
}

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link href={`/experiences/${experience.slug}`} className="sx-card-link">
      <article className="sx-card">
        <div className="xp-card-head">
          <CompanyLogo experience={experience} />
          <div>
            <h3>{experience.title}</h3>
            <p>{[experience.company, experience.location, experience.type].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        {experience.summary && <p className="line-clamp-3">{experience.summary}</p>}
        {(experience.techStack?.length ?? 0) > 0 && (
          <div className="sx-chips">{experience.techStack?.slice(0, 5).map((tech) => <span key={tech} className="sx-chip">{tech}</span>)}</div>
        )}
        <span className="sx-more">View role →</span>
      </article>
    </Link>
  )
}
