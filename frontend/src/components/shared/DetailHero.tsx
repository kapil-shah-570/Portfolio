import Link from 'next/link'
import type { ReactNode } from 'react'

/** Top of a detail page: breadcrumb, title block, and an optional 3D visual. */
export function DetailHero({
  back,
  kicker,
  title,
  lead,
  meta,
  actions,
  visual,
}: {
  back: { href: string; label: string }
  kicker: ReactNode
  title: string
  lead?: ReactNode
  meta?: ReactNode
  actions?: ReactNode
  visual?: ReactNode
}) {
  return (
    <header className="dx-hero">
      <div className="cx-hero-backdrop" aria-hidden="true" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="dx-crumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={back.href}>{back.label}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className={`dx-hero-grid ${visual ? 'has-visual' : ''}`}>
          <div className="hero-copy-enter">
            <span className="dx-kicker">{kicker}</span>
            <h1 className="dx-title">{title}</h1>
            {lead && <div className="dx-lead">{lead}</div>}
            {meta && <div className="dx-meta">{meta}</div>}
            {actions && <div className="dx-actions">{actions}</div>}
          </div>
          {visual && <div className="dx-hero-visual">{visual}</div>}
        </div>
      </div>
    </header>
  )
}

export function DetailSection({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  return (
    <section className="dx-section" data-reveal>
      {kicker && <p className="sx-kicker">{kicker}</p>}
      <h2 className="dx-section-title">{title}</h2>
      {children}
    </section>
  )
}
