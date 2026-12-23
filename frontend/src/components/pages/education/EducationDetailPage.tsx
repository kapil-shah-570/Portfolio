import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Award, CalendarRange, Flag, GraduationCap } from 'lucide-react'
import { serverGet, serverGetBySlug } from '@/lib/api'
import type { Certificate, EducationEntry } from '@/lib/types'
import { durationBetween, formatDate, isOngoing } from '@/lib/format'
import { DetailHero, DetailSection } from '@/components/shared/DetailHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Frame3D } from '@/components/visual/Frame3D'
import { TiltCard } from '@/components/visual/TiltCard'
import EducationCard, { educationPeriod } from './EducationCard'

type Entry = EducationEntry & { slug: string }

export async function getPageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await serverGetBySlug<Entry>('educations', slug)
  return {
    title: entry ? `${entry.degree} — ${entry.institution}` : 'Education',
    description: entry?.description?.slice(0, 160),
  }
}

export default async function EducationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await serverGetBySlug<Entry>('educations', slug)
  if (!entry) notFound()

  const [all, certificates] = await Promise.all([
    serverGet<EducationEntry[]>('/educations'),
    serverGet<Certificate[]>('/certificates'),
  ])
  const related = (Array.isArray(all) ? all : []).filter((item) => item.slug !== entry.slug).slice(0, 3)
  const ongoing = isOngoing(entry.endDate)
  const period = educationPeriod(entry)
  const duration = durationBetween(entry.startDate, entry.endDate)
  const institution = entry.institution || 'Institution'
  const facts = [
    ['Institution', institution],
    ['Location', entry.location],
    ['Period', period],
    ['Duration', duration],
    ['Status', ongoing ? 'In progress' : 'Completed'],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]))

  return (
    <>
      <DetailHero
        back={{ href: '/education', label: 'Education' }}
        kicker={<>{ongoing ? <span className="status-dot" aria-hidden="true" /> : <GraduationCap size={13} aria-hidden="true" />}{ongoing ? 'Currently studying' : 'Completed'}</>}
        title={entry.degree}
        lead={<p><strong className="text-[var(--foreground)]">{institution}</strong>{entry.location ? ` · ${entry.location}` : ''}</p>}
        meta={<><span className="sx-chip">{period}</span>{duration && <span className="sx-chip">{duration}</span>}</>}
        visual={
          <Frame3D src={entry.logo} alt={`${institution} logo`} contain chips={[ongoing ? 'In progress' : 'Graduated', entry.location].filter((c): c is string => Boolean(c))}>
            <div className="cert-placeholder" aria-hidden="true">
              <GraduationCap size={64} className="text-[var(--accent-2)]" />
              <strong>{institution}</strong>
              <span>{entry.degree}</span>
            </div>
          </Frame3D>
        }
      />

      <div className="container-x dx-body has-aside">
        <div>
          <DetailSection kicker="Journey" title="Timeline">
            <div className="edu-journey" data-reveal>
              <div className="edu-journey-node">
                <span className="edu-journey-icon"><Flag size={16} aria-hidden="true" /></span>
                <small>Started</small>
                <strong>{formatDate(entry.startDate) || '—'}</strong>
              </div>
              <div className={`edu-journey-bar ${ongoing ? 'is-live' : ''}`}>
                <span>{duration || 'Duration'}</span>
              </div>
              <div className="edu-journey-node">
                <span className={`edu-journey-icon ${ongoing ? 'is-live' : 'is-done'}`}>
                  {ongoing ? <CalendarRange size={16} aria-hidden="true" /> : <GraduationCap size={16} aria-hidden="true" />}
                </span>
                <small>{ongoing ? (entry.endDate ? 'Expected' : 'Status') : 'Graduated'}</small>
                <strong>{entry.endDate ? formatDate(entry.endDate) : 'In progress'}</strong>
              </div>
            </div>
          </DetailSection>

          {entry.description && (
            <DetailSection kicker="Overview" title="What I studied">
              <p className="dx-prose whitespace-pre-line">{entry.description}</p>
            </DetailSection>
          )}

          {certificates.length > 0 && (
            <DetailSection kicker="Keep learning" title="Building on this foundation">
              <p className="dx-prose mb-5">Alongside formal study I keep learning through professional certifications.</p>
              <div className="edu-cert-list">
                {certificates.slice(0, 4).map((certificate) => (
                  <Link key={certificate._id} href={`/certificates/${certificate.slug}`} className="edu-cert-row">
                    <span className="sx-icon"><Award size={18} aria-hidden="true" /></span>
                    <span><strong>{certificate.title}</strong><small>{[certificate.issuer, formatDate(certificate.date)].filter(Boolean).join(' · ')}</small></span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </DetailSection>
          )}
        </div>

        <aside className="dx-aside" aria-label="Education facts">
          <div className="sx-card">
            <p className="sx-kicker">At a glance</p>
            <dl className="dx-facts mt-5">
              {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
          <div className="sx-card">
            <h3 className="!mt-0">See it in practice</h3>
            <p>The projects I build are where this education turns into real results.</p>
            <Link href="/projects" className="btn btn-primary btn-sm mt-4">View projects <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="dx-related">
          <div className="container-x">
            <SectionIntro kicker="Education" title="More of my studies" />
            <div className="grid sx-grid sx-grid-3">
              {related.map((item, index) => <TiltCard key={item._id ?? item.slug ?? index}><EducationCard entry={item} compact /></TiltCard>)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
