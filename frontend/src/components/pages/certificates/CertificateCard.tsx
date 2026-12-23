import Link from 'next/link'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import type { Certificate } from '@/lib/types'
import { formatDate, safeUrl } from '@/lib/format'
import { CertSeal } from '@/components/visual/CertVault3D'

const monogram = (value: string) => value.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase()

/**
 * A certificate shown as a document: ornamental border, issuer monogram, a
 * holographic seal that shimmers on hover, and a separate "Verify" button that
 * opens the issuer's verification page. The whole card opens the detail page.
 */
export default function CertificateCard({ certificate }: { certificate: Certificate }) {
  const issuer = certificate.issuer || 'Independent'
  const date = formatDate(certificate.date)
  const verifyUrl = safeUrl(certificate.credentialUrl)
  const skills = certificate.skills ?? []

  return (
    <article className="cd-card">
      {/* Mouse/touch target for the whole card; keyboard and screen-reader users get the title link. */}
      <Link href={`/certificates/${certificate.slug}`} className="cd-overlay" tabIndex={-1} aria-hidden="true" />
      <div className="cd-paper">
        <span className="cd-border" aria-hidden="true" />
        <span className="cd-sheen" aria-hidden="true" />

        <div className="cd-media">
          {certificate.image
            ? <img src={certificate.image} alt="" loading="lazy" />
            : (
              <div className="cd-emblem" aria-hidden="true">
                <span>{monogram(issuer)}</span>
              </div>
            )}
          {verifyUrl && <span className="cd-verified"><ShieldCheck size={12} aria-hidden="true" /> Verifiable</span>}
        </div>

        <div className="cd-body">
          <p className="cd-kicker">Certificate · {issuer}</p>
          <h3 className="cd-title">
            <Link href={`/certificates/${certificate.slug}`} className="cd-link">{certificate.title}</Link>
          </h3>
          <p className="cd-meta">
            {date && <span>Issued {date}</span>}
            {certificate.credentialId && <span className="cd-id">ID {certificate.credentialId}</span>}
          </p>
          {skills.length > 0 && (
            <ul className="cd-skills" aria-label="Skills covered">
              {skills.slice(0, 3).map((skill) => <li key={skill}>{skill}</li>)}
              {skills.length > 3 && <li className="is-more">+{skills.length - 3}</li>}
            </ul>
          )}
        </div>

        <CertSeal className="cd-seal" />
      </div>

      <footer className="cd-footer">
        <span className="cd-open" aria-hidden="true">View details <ArrowUpRight size={14} /></span>
        {verifyUrl && (
          <a className="cd-verify" href={verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${certificate.title} on the issuer's site (opens in a new tab)`}>
            Verify <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </footer>
    </article>
  )
}
