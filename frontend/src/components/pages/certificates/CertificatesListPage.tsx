import Link from 'next/link'
import { ArrowRight, Award, BookOpenCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { serverGet } from '@/lib/api'
import type { Certificate } from '@/lib/types'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { CtaBand } from '@/components/shared/CtaBand'
import { Medal3D } from '@/components/visual/Medal3D'
import { TiltCard } from '@/components/visual/TiltCard'
import CertificatesExplorer from './CertificatesExplorer'

const promises = [
  { icon: ShieldCheck, title: 'Independently verifiable', text: 'Where the issuer offers it, every certificate links to its official verification page.' },
  { icon: BookOpenCheck, title: 'Mapped to real skills', text: 'Each credential lists the skills it covers, so you can see what it proves in practice.' },
  { icon: Sparkles, title: 'Always learning', text: 'New courses and certifications are added as I complete them.' },
]

export default async function CertificatesListPage() {
  const certificates = (await serverGet<Certificate[]>('/certificates'))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const issuers = new Set(certificates.map((c) => c.issuer || 'Independent'))
  const skills = new Set(certificates.flatMap((c) => c.skills ?? []))
  const verifiable = certificates.filter((c) => /^https?:\/\//i.test(c.credentialUrl ?? '')).length

  return (
    <>
      <CollectionHero
        id="certificates-heading"
        kicker="Credentials"
        title={<>Certified, verified, <span className="sx-gradient-text">always learning.</span></>}
        text="Courses and certifications that back up my skills. Each one links to its official verification page where available."
        stats={[
          { value: String(certificates.length), label: 'Certificates' },
          { value: String(issuers.size), label: 'Issuers' },
          { value: String(verifiable || skills.size), label: verifiable ? 'Verifiable online' : 'Skills covered' },
        ]}
        visual={<Medal3D front="Certified" back="Verified" />}
      />

      <section className="sx-section sx-section-tight">
        <div className="container-x">
          {certificates.length > 0 ? (
            <CertificatesExplorer certificates={certificates} />
          ) : (
            <div className="cert-empty" data-reveal>
              <span className="cert-seal cert-empty-seal"><Award size={28} aria-hidden="true" /></span>
              <h2 className="sx-title !text-3xl">Credentials are being added</h2>
              <p className="sx-text mx-auto">
                I am uploading my certificates with their verification links. In the meantime, my skills and projects
                show what I can do in practice.
              </p>
              <div className="sx-hero-actions justify-center">
                <Link href="/skills" className="btn btn-primary">Explore my skills <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link href="/projects" className="btn btn-ghost">See my projects</Link>
              </div>
            </div>
          )}

          <div className="grid sx-grid sx-grid-3">
            {promises.map(({ icon: Icon, title, text }) => (
              <TiltCard key={title}>
                <article className="sx-card">
                  <span className="sx-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Skills backed by real credentials." text="Want to see how I apply them? Let’s talk about your project or role." />
    </>
  )
}
