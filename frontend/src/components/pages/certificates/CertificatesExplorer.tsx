'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FilterBar, gridItemMotion } from '@/components/shared/FilterBar'
import type { Certificate } from '@/lib/types'
import CertificateCard from './CertificateCard'

export default function CertificatesExplorer({ certificates }: { certificates: Certificate[] }) {
  const [issuer, setIssuer] = useState('All')
  const [query, setQuery] = useState('')

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    certificates.forEach((c) => { const issuer = c.issuer || 'Independent'; counts.set(issuer, (counts.get(issuer) ?? 0) + 1) })
    return [{ label: 'All', count: certificates.length }, ...[...counts].map(([label, count]) => ({ label, count }))]
  }, [certificates])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return certificates
      .filter((c) => issuer === 'All' || (c.issuer || 'Independent') === issuer)
      .filter((c) => !needle || [c.title, c.issuer, c.description, ...(c.skills ?? [])].some((v) => v?.toLowerCase().includes(needle)))
  }, [certificates, issuer, query])

  if (certificates.length === 0) {
    return <div className="cx-empty"><strong>Certificates coming soon</strong><span>Verified credentials will be listed here.</span></div>
  }

  return (
    <>
      <FilterBar
        id="certificates"
        options={options}
        active={issuer}
        onChange={setIssuer}
        query={query}
        onQuery={setQuery}
        placeholder="Search certificates or skills…"
        resultLabel={`Showing ${visible.length} of ${certificates.length} certificates`}
      />
      {visible.length === 0 ? (
        <div className="cx-empty">
          <strong>No matching certificates</strong>
          <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={() => { setIssuer('All'); setQuery('') }}>Reset filters</button>
        </div>
      ) : (
        <motion.div layout className="cx-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((certificate) => (
              <motion.div key={certificate._id} {...gridItemMotion}>
                <CertificateCard certificate={certificate} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
