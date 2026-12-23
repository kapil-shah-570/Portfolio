import Link from 'next/link'
import { GraduationCap, MapPin } from 'lucide-react'
import type { EducationEntry } from '@/lib/types'
import { durationBetween, formatDate, isOngoing } from '@/lib/format'

export function educationPeriod(entry: EducationEntry) {
  const start = formatDate(entry.startDate)
  const end = entry.endDate ? formatDate(entry.endDate) : 'Present'
  return start ? `${start} — ${end}` : end
}

export function InstitutionLogo({ entry, large = false }: { entry: EducationEntry; large?: boolean }) {
  return (
    <span className={`xp-logo edu-logo ${large ? 'is-large' : ''}`} aria-hidden="true">
      {entry.logo ? <img src={entry.logo} alt="" /> : (entry.institution || entry.degree || '?').slice(0, 1)}
    </span>
  )
}

export default function EducationCard({ entry, compact = false }: { entry: EducationEntry; compact?: boolean }) {
  const ongoing = isOngoing(entry.endDate)
  const duration = durationBetween(entry.startDate, entry.endDate)
  const body = (
    <article className="sx-card edu-card">
      <span className="edu-card-corner" aria-hidden="true"><GraduationCap size={18} /></span>
      <div className="xp-card-head">
        <InstitutionLogo entry={entry} />
        <div>
          <h3>{entry.degree}</h3>
          <p>{entry.institution}</p>
        </div>
      </div>
      <div className="sx-chips edu-chips">
        {ongoing
          ? <span className="sx-chip edu-chip-live"><span className="status-dot" aria-hidden="true" />In progress</span>
          : <span className="sx-chip">Completed</span>}
        {duration && <span className="sx-chip">{duration}</span>}
        {entry.location && <span className="sx-chip"><MapPin size={12} className="mr-1 inline" aria-hidden="true" />{entry.location}</span>}
      </div>
      {!compact && entry.description && <p className="line-clamp-3">{entry.description}</p>}
      {entry.slug && <span className="sx-more">View details →</span>}
    </article>
  )
  return entry.slug ? <Link href={`/education/${entry.slug}`} className="sx-card-link">{body}</Link> : body
}
