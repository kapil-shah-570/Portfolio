import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { serverGet, serverGetBySlug } from '@/lib/api'
import type { Certificate } from '@/lib/types'
import { DetailHero, DetailSection } from '@/components/shared/DetailHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Frame3D } from '@/components/visual/Frame3D'
import { Medal3D } from '@/components/visual/Medal3D'
import CertificateCard from './CertificateCard'
import { formatDate, safeUrl } from '@/lib/format'

export async function getPageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const certificate = await serverGetBySlug<Certificate>('certificates', slug)
  return { title: certificate ? `${certificate.title} — Certificate` : 'Certificate', description: certificate?.description }
}

export default async function CertificateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const certificate = await serverGetBySlug<Certificate>('certificates', slug)
  if (!certificate) notFound()

  const all = (await serverGet<Certificate[]>('/certificates')).filter((item) => item.slug !== certificate.slug)
  const related = [
    ...all.filter((item) => item.skills?.some((skill) => certificate.skills?.includes(skill))),
    ...all.filter((item) => !item.skills?.some((skill) => certificate.skills?.includes(skill))),
  ].slice(0, 3)
  const issuer = certificate.issuer || 'Independent'
  const date = formatDate(certificate.date)
  const credentialUrl = safeUrl(certificate.credentialUrl)
  const facts = [
    ['Issuer', issuer],
    ['Issued', date],
    ['Credential ID', certificate.credentialId],
    ['Skills', certificate.skills?.length ? String(certificate.skills.length) : undefined],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]))

  return (
    <>
      <DetailHero
        back={{ href: '/certificates', label: 'Certificates' }}
        kicker={<><ShieldCheck size={13} aria-hidden="true" /> {credentialUrl ? 'Verifiable credential' : 'Credential'}</>}
        title={certificate.title}
        lead={<p>Issued by <strong className="text-[var(--foreground)]">{issuer}</strong>{date ? ` in ${date}` : ''}.</p>}
        meta={certificate.skills?.slice(0, 6).map((skill) => <span key={skill} className="sx-chip">{skill}</span>)}
        actions={credentialUrl && (
          <a href={credentialUrl} target="_blank" rel="noreferrer" className="btn btn-primary"><ShieldCheck size={16} aria-hidden="true" /> Verify credential</a>
        )}
        visual={certificate.image
          ? <Frame3D src={certificate.image} alt={`${certificate.title} certificate`} contain chips={[issuer, date].filter(Boolean)} />
          : <Medal3D front={issuer.slice(0, 14)} back={date || 'Verified'} />}
      />

      <div className="container-x dx-body has-aside">
        <div>
          <DetailSection kicker="Overview" title="About this certificate">
            <p className="dx-prose">{certificate.description || `A ${issuer} credential covering ${certificate.skills?.join(', ') || 'core professional skills'}.`}</p>
          </DetailSection>
          {(certificate.skills?.length ?? 0) > 0 && (
            <DetailSection kicker="Coverage" title="Skills covered">
              <ul className="dx-list">{certificate.skills?.map((skill) => <li key={skill}><span>✓</span>{skill}</li>)}</ul>
            </DetailSection>
          )}
        </div>
        <aside className="dx-aside" aria-label="Credential details">
          <div className="sx-card">
            <p className="sx-kicker">Credential</p>
            <dl className="dx-facts mt-5">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd className={label === 'Credential ID' ? 'font-mono' : ''}>{value}</dd></div>)}</dl>
            {credentialUrl && (
              <a href={credentialUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm mt-5 w-full">Open verification page ↗</a>
            )}
          </div>
          <div className="sx-card">
            <h3 className="!mt-0">Put these skills to work</h3>
            <p>Let’s discuss your project or open role.</p>
            <Link href="/contact" className="btn btn-primary btn-sm mt-4">Get in touch <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="dx-related">
          <div className="container-x">
            <SectionIntro kicker="Credentials" title="Related certificates" />
            <div className="grid sx-grid sx-grid-3">{related.map((item) => <CertificateCard key={item._id} certificate={item} />)}</div>
          </div>
        </section>
      )}
    </>
  )
}
