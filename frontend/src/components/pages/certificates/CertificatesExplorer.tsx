'use client'

import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarRange, LayoutGrid, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { FilterBar, gridItemMotion } from '@/components/shared/FilterBar'
import type { Certificate } from '@/lib/types'
import { formatDate, safeUrl } from '@/lib/format'
import CertificateCard from './CertificateCard'

type Sort = 'newest' | 'oldest' | 'az'
type View = 'grid' | 'timeline'

const sorters: Record<Sort, (a: Certificate, b: Certificate) => number> = {
  newest: (a, b) => (b.date || '').localeCompare(a.date || ''),
  oldest: (a, b) => (a.date || '').localeCompare(b.date || ''),
  az: (a, b) => a.title.localeCompare(b.title),
}

export default function CertificatesExplorer({ certificates }: { certificates: Certificate[] }) {
  const [issuer, setIssuer] = useState('All')
  const [query, setQuery] = useState('')
  const [skill, setSkill] = useState<string | null>(null)
  const [sort, setSort] = useState<Sort>('newest')
  const [view, setView] = useState<View>('grid')

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    certificates.forEach((c) => { const name = c.issuer || 'Independent'; counts.set(name, (counts.get(name) ?? 0) + 1) })
    return [{ label: 'All', count: certificates.length }, ...[...counts].map(([label, count]) => ({ label, count }))]
  }, [certificates])

  // Skills proven by the most certificates, as one-click filters.
  const topSkills = useMemo(() => {
    const counts = new Map<string, number>()
    certificates.forEach((c) => (c.skills ?? []).forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1)))
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10)
  }, [certificates])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return certificates
      .filter((c) => issuer === 'All' || (c.issuer || 'Independent') === issuer)
      .filter((c) => !skill || (c.skills ?? []).includes(skill))
      .filter((c) => !needle || [c.title, c.issuer, c.description, c.credentialId, ...(c.skills ?? [])].some((v) => v?.toLowerCase().includes(needle)))
      .sort(sorters[sort])
  }, [certificates, issuer, skill, query, sort])

  const byYear = useMemo(() => {
    const groups = new Map<string, Certificate[]>()
    visible.forEach((c) => {
      const year = /^\d{4}/.exec(c.date || '')?.[0] ?? 'Undated'
      groups.set(year, [...(groups.get(year) ?? []), c])
    })
    return [...groups]
  }, [visible])

  const reset = () => { setIssuer('All'); setQuery(''); setSkill(null) }

  return (
    <>
      <FilterBar
        id="certificates"
        options={options}
        active={issuer}
        onChange={setIssuer}
        query={query}
        onQuery={setQuery}
        placeholder="Search title, issuer, skill or credential ID…"
        resultLabel={`Showing ${visible.length} of ${certificates.length} certificates`}
      />

      {topSkills.length > 0 && (
        <div className="cd-skillbar" role="group" aria-label="Filter by skill">
          <span>Skills proven</span>
          {topSkills.map(([name, count]) => (
            <button key={name} type="button" aria-pressed={skill === name} className={skill === name ? 'is-on' : undefined} onClick={() => setSkill((value) => (value === name ? null : name))}>
              {name}<small>{count}</small>
            </button>
          ))}
        </div>
      )}

      <div className="sk-toolbar cd-toolbar">
        <div className="sk-sort" role="group" aria-label="Sort certificates">
          <span>Sort</span>
          {([['newest', 'Newest'], ['oldest', 'Oldest'], ['az', 'A–Z']] as const).map(([value, label]) => (
            <button key={value} type="button" aria-pressed={sort === value} className={sort === value ? 'is-active' : undefined} onClick={() => setSort(value)}>{label}</button>
          ))}
        </div>
        <div className="sk-view" role="group" aria-label="Layout">
          <button type="button" aria-pressed={view === 'grid'} className={view === 'grid' ? 'is-active' : undefined} onClick={() => setView('grid')}><LayoutGrid size={14} aria-hidden="true" /> Grid</button>
          <button type="button" aria-pressed={view === 'timeline'} className={view === 'timeline' ? 'is-active' : undefined} onClick={() => setView('timeline')}><CalendarRange size={14} aria-hidden="true" /> Timeline</button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="cx-empty">
          <strong>No matching certificates</strong>
          <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={reset}>Reset filters</button>
        </div>
      ) : view === 'grid' ? (
        <motion.div layout className="cd-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((certificate) => (
              <motion.div key={certificate._id} {...gridItemMotion}>
                <CertificateCard certificate={certificate} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <ol className="cd-timeline">
          {byYear.map(([year, items]) => (
            <li key={year} className="cd-year" data-reveal>
              <h3 className="cd-year-label"><span>{year}</span><small>{items.length} {items.length === 1 ? 'credential' : 'credentials'}</small></h3>
              <ul>
                {items.map((c) => {
                  const verify = safeUrl(c.credentialUrl)
                  return (
                    <li key={c._id} className="cd-row">
                      <span className="cd-row-dot" aria-hidden="true" />
                      <div className="cd-row-main">
                        <Link href={`/certificates/${c.slug}`} className="cd-row-title">{c.title}</Link>
                        <span className="cd-row-meta">{[c.issuer || 'Independent', formatDate(c.date)].filter(Boolean).join(' · ')}</span>
                      </div>
                      {(c.skills?.length ?? 0) > 0 && <span className="cd-row-skills">{c.skills?.slice(0, 3).join(' · ')}</span>}
                      {verify
                        ? <a className="cd-verify" href={verify} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.title} (opens in a new tab)`}><ShieldCheck size={13} aria-hidden="true" /> Verify</a>
                        : <span className="cd-row-none">Not online</span>}
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
