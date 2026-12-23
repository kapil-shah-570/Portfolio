import type { ReactNode } from 'react'
import { CountUp } from '@/components/visual/CountUp'

/** `animate: false` shows the value as-is (for values like "UTC+5:45" that shouldn't count up). */
export type HeroStat = { value: string; label: string; animate?: boolean }

/** Top of a list page: copy and stats on the left, a 3D centrepiece on the right. */
export function CollectionHero({
  id,
  kicker,
  title,
  text,
  stats = [],
  visual,
  children,
}: {
  id: string
  kicker: string
  title: ReactNode
  text: string
  stats?: HeroStat[]
  visual: ReactNode
  /** Extra content under the intro text, e.g. a status badge or buttons. */
  children?: ReactNode
}) {
  // Zeros look broken ("0 certificates"), so only show stats that have a value.
  const shownStats = stats.filter((stat) => !/^0\D*$/.test(stat.value.trim()))
  return (
    <section className="sx-page-hero cx-hero overflow-hidden" aria-labelledby={id}>
      <div className="cx-hero-backdrop" aria-hidden="true" />
      <div className="container-x sx-page-hero-grid">
        <div className="hero-copy-enter">
          <span className="eyebrow">{kicker}</span>
          <h1 id={id} className="sx-page-title">{title}</h1>
          <p className="sx-lead">{text}</p>
          {children}
          {shownStats.length > 0 && (
            <dl className="cx-stats">
              {shownStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <strong>{stat.animate === false ? stat.value : <CountUp value={stat.value} />}</strong>
                    <span aria-hidden="true">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="cx-hero-visual">{visual}</div>
      </div>
    </section>
  )
}
