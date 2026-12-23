import Link from 'next/link'
import { Award, ShieldCheck } from 'lucide-react'
import type { Certificate } from '@/lib/types'
import { formatDate, safeUrl } from '@/lib/format'

/**
 * Flips in 3D on hover or keyboard focus to reveal the credential details.
 * On touch screens (no hover) it stays flat and shows the key details on the front instead.
 */
export default function CertificateCard({ certificate }: { certificate: Certificate }) {
  const issuer = certificate.issuer || 'Independent'
  const date = formatDate(certificate.date)
  const verifiable = Boolean(safeUrl(certificate.credentialUrl))

  return (
    <Link href={`/certificates/${certificate.slug}`} className="sx-card-link flip-card" aria-label={`${certificate.title}, issued by ${issuer}${date ? `, ${date}` : ''}`}>
      <div className="flip-card-inner">
        <article className="sx-card flip-face flip-front">
          <div className="sx-media cert-media">
            <div className="cx-badge-row">
              {verifiable && <span className="cx-badge cx-badge-accent"><ShieldCheck size={11} className="mr-1 inline" aria-hidden="true" />Verifiable</span>}
            </div>
            {certificate.image
              ? <img src={certificate.image} alt="" loading="lazy" />
              : (
                <div className="cert-placeholder" aria-hidden="true">
                  <Award size={30} className="text-[var(--accent-2)]" />
                  <strong>{certificate.title}</strong>
                  <span>{issuer}</span>
                </div>
              )}
          </div>
          <p className="sx-index mt-5">{[issuer, date].filter(Boolean).join(' · ')}</p>
          <h3 className="!mt-2 line-clamp-2">{certificate.title}</h3>
          {(certificate.skills?.length ?? 0) > 0 && (
            <div className="sx-chips cert-touch-only">{certificate.skills?.slice(0, 3).map((skill) => <span key={skill} className="sx-chip">{skill}</span>)}</div>
          )}
          <p className="flip-hint" aria-hidden="true">Hover to see details ↻</p>
          <span className="sx-more cert-touch-only">View certificate →</span>
        </article>
        <article className="sx-card flip-face flip-back" aria-hidden="true">
          <div>
            <span className="cert-seal"><Award size={22} /></span>
            <h3 className="line-clamp-2">{certificate.title}</h3>
            {certificate.description && <p className="line-clamp-4">{certificate.description}</p>}
            {(certificate.skills?.length ?? 0) > 0 && (
              <div className="sx-chips">{certificate.skills?.slice(0, 5).map((skill) => <span key={skill} className="sx-chip">{skill}</span>)}</div>
            )}
          </div>
          <div>
            {certificate.credentialId && <p className="sx-index truncate">ID · {certificate.credentialId}</p>}
            <span className="sx-more">View certificate →</span>
          </div>
        </article>
      </div>
    </Link>
  )
}
