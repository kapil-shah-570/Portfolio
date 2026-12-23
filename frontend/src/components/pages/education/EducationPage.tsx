import Link from 'next/link'
import { ArrowRight, BookOpen, GraduationCap, Hammer, Lightbulb, RefreshCw } from 'lucide-react'
import { serverGet } from '@/lib/api'
import type { Certificate, Education } from '@/lib/types'
import { isOngoing, monthsBetween } from '@/lib/format'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { CtaBand } from '@/components/shared/CtaBand'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Books3D } from '@/components/visual/Books3D'
import { ScrollTimeline } from '@/components/visual/ScrollTimeline'
import { TiltCard } from '@/components/visual/TiltCard'
import CertificateCard from '@/components/pages/certificates/CertificateCard'
import EducationCard, { educationPeriod } from './EducationCard'

const principles = [
  { icon: BookOpen, title: 'Fundamentals first', text: 'Algorithms, data structures and system design: the foundations that make every framework easier to learn.' },
  { icon: Hammer, title: 'Learn by building', text: 'Every new concept turns into a project, so knowledge becomes working software rather than notes.' },
  { icon: RefreshCw, title: 'Stay current', text: 'Courses, documentation and certifications keep my skills in step with how the industry actually works.' },
  { icon: Lightbulb, title: 'Teach to master', text: 'Writing and explaining what I learn is how I find the gaps and close them.' },
]

export default async function EducationPage() {
  const [education, certificates] = await Promise.all([
    serverGet<Education>('/education'),
    serverGet<Certificate[]>('/certificates'),
  ])
  // Ongoing studies first, then the most recent start date.
  const timeline = [...(education.timeline ?? [])].sort((a, b) =>
    Number(isOngoing(b.endDate)) - Number(isOngoing(a.endDate)) || (b.startDate || '').localeCompare(a.startDate || ''))
  const institutions = [...new Set(timeline.map((entry) => entry.institution).filter(Boolean))]
  const years = Math.round(timeline.reduce((sum, entry) => sum + monthsBetween(entry.startDate, entry.endDate), 0) / 12)
  const latestCertificates = [...certificates].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 3)

  return (
    <>
      <CollectionHero
        id="education-heading"
        kicker="Education"
        title={<>Learning that <span className="sx-gradient-text">never stops.</span></>}
        text={education.subheading || 'My academic path, and the courses and certifications that keep building on it.'}
        stats={[
          { value: String(timeline.length), label: timeline.length === 1 ? 'Qualification' : 'Qualifications' },
          { value: `${years}+`, label: 'Years of study' },
          { value: String(certificates.length), label: 'Certificates' },
        ]}
        visual={<Books3D labels={institutions} />}
      />

      <section className="sx-section sx-section-tight" aria-labelledby="edu-path-heading">
        <div className="container-x">
          <SectionIntro id="edu-path-heading" kicker="Academic path" title="Where I studied" text="Scroll through the timeline. Each step links to the details." />
          {timeline.length === 0 ? (
            <div className="cert-empty" data-reveal>
              <span className="cert-seal cert-empty-seal"><GraduationCap size={28} aria-hidden="true" /></span>
              <h3 className="sx-title !text-3xl">Education details are being added</h3>
              <p className="sx-text mx-auto">My degrees and studies will appear here soon. Meanwhile, my certificates and skills show what I have been learning.</p>
              <div className="sx-hero-actions justify-center">
                <Link href="/certificates" className="btn btn-primary">View certificates <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link href="/skills" className="btn btn-ghost">Explore skills</Link>
              </div>
            </div>
          ) : (
            <ScrollTimeline className="xp-timeline edu-timeline">
              <span className="xp-line" aria-hidden="true" />
              <span className="xp-line-fill" aria-hidden="true" />
              <ol className="xp-list">
                {timeline.map((entry, index) => (
                  <li key={entry._id ?? entry.slug ?? index} className="xp-item" data-reveal>
                    <span className={`xp-dot ${isOngoing(entry.endDate) ? 'is-current' : ''}`} aria-hidden="true" />
                    <span className="xp-date">{educationPeriod(entry)}</span>
                    <TiltCard><EducationCard entry={entry} /></TiltCard>
                  </li>
                ))}
              </ol>
            </ScrollTimeline>
          )}
        </div>
      </section>

      {education.certificationsSummary && (
        <section className="sx-section sx-section-tight">
          <div className="container-x">
            <blockquote className="edu-quote" data-reveal>{education.certificationsSummary}</blockquote>
          </div>
        </section>
      )}

      {latestCertificates.length > 0 && (
        <section className="sx-section sx-section-tight" aria-labelledby="edu-certs-heading">
          <div className="container-x">
            <SectionIntro
              id="edu-certs-heading"
              kicker="Beyond the classroom"
              title="Recent certifications"
              action={<Link href="/certificates" className="btn btn-ghost btn-sm">All certificates <ArrowRight size={15} aria-hidden="true" /></Link>}
            />
            <div className="cx-grid mt-10">
              {latestCertificates.map((certificate) => <CertificateCard key={certificate._id} certificate={certificate} />)}
            </div>
          </div>
        </section>
      )}

      <section className="sx-section sx-section-tight" aria-labelledby="edu-how-heading">
        <div className="container-x">
          <SectionIntro id="edu-how-heading" kicker="How I learn" title="A learning system, not a one-off degree" />
          <div className="grid sx-grid sx-grid-4 edu-principles">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <TiltCard key={title}>
                <article className="sx-card" data-reveal>
                  <span className="edu-step">{String(index + 1).padStart(2, '0')}</span>
                  <span className="sx-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="A solid foundation, applied every day." text="See how my studies turn into real products, or get in touch to work together." />
    </>
  )
}
