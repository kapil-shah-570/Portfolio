'use client'

import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'

export type FilterOption = { label: string; count: number }

/** Search box plus pill filters; the active pill slides between options. */
export function FilterBar({
  id,
  options,
  active,
  onChange,
  query,
  onQuery,
  placeholder,
  resultLabel,
}: {
  id: string
  options: FilterOption[]
  active: string
  onChange: (value: string) => void
  query?: string
  onQuery?: (value: string) => void
  placeholder?: string
  resultLabel: string
}) {
  return (
    <div className="cx-filterbar" data-reveal>
      {onQuery && (
        <label className="cx-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">{placeholder}</span>
          <input type="search" value={query} onChange={(event) => onQuery(event.target.value)} placeholder={placeholder} />
          {query && (
            <button type="button" onClick={() => onQuery('')} aria-label="Clear search"><X size={15} aria-hidden="true" /></button>
          )}
        </label>
      )}
      {options.length > 1 && (
        <div className="cx-pills" role="group" aria-label="Filter">
          {options.map((option) => {
            const selected = option.label === active
            return (
              <button key={option.label} type="button" aria-pressed={selected} onClick={() => onChange(option.label)} className={`cx-pill ${selected ? 'is-active' : ''}`}>
                {selected && <motion.span layoutId={`${id}-pill`} className="cx-pill-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="cx-pill-label">{option.label}</span>
                <span className="cx-pill-count">{option.count}</span>
              </button>
            )
          })}
        </div>
      )}
      <p className="cx-result" aria-live="polite">{resultLabel}</p>
    </div>
  )
}

/** Shared motion presets for grids that re-flow when filtered. */
export const gridItemMotion = {
  layout: true,
  initial: { opacity: 0, y: 24, rotateX: -8, scale: 0.97 },
  animate: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
  exit: { opacity: 0, y: -12, scale: 0.96, transition: { duration: 0.18 } },
  transition: { type: 'spring', stiffness: 260, damping: 26 },
} as const
