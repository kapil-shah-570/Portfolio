import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import { CtaPortal3D } from '@/components/visual/CtaPortal3D'
import type { SocialLink } from '@/lib/types'

export function CtaBand({
  title = 'Have a project in mind? Let’s build it properly.',
  text = 'Whether it is a new product, a redesign, or a role on your team, I would love to hear what you are working on.',
  email,
  socials = [],
}: {
  title?: string
  text?: string
  email?: string
  socials?: SocialLink[]
}) {
  const links = socials.filter((social) => /^(https?:|mailto:)/.test(social.url))

  return (
    <section className="sx-section">
      <div className="container-x">
        <div className="sx-cta" data-reveal>
          <div>
            <p className="sx-kicker">Next step</p>
            <h2 className="sx-title">{title}</h2>
            <p className="sx-text">{text}</p>
            <div className="sx-cta-actions">
              <Link href="/contact" className="btn btn-primary">
                Start a conversation <ArrowRight size={17} aria-hidden="true" />
              </Link>
              {email && (
                <a href={`mailto:${email}`} className="btn btn-ghost">
                  <Mail size={17} aria-hidden="true" /> {email}
                </a>
              )}
            </div>
            {links.length > 0 && (
              <div className="sx-socials">
                {links.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    className="sx-social"
                    {...(social.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {social.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="sx-cta-visual">
            <CtaPortal3D />
          </div>
        </div>
      </div>
    </section>
  )
}
