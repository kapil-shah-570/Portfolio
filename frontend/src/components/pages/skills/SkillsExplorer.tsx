'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { FilterBar, gridItemMotion } from '@/components/shared/FilterBar'
import type { Skill } from '@/lib/types'
import SkillCard, { SkillRow } from './SkillCard'

const SORTS = {
  level: { label: 'Proficiency', compare: (a: Skill, b: Skill) => b.level - a.level },
  years: { label: 'Experience', compare: (a: Skill, b: Skill) => (b.yearsOfExperience ?? 0) - (a.yearsOfExperience ?? 0) || b.level - a.level },
  name: { label: 'A–Z', compare: (a: Skill, b: Skill) => a.name.localeCompare(b.name) },
}
type SortKey = keyof typeof SORTS

export default function SkillsExplorer({ skills }: { skills: Skill[] }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('level')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    skills.forEach((skill) => counts.set(skill.category || 'Other', (counts.get(skill.category || 'Other') ?? 0) + 1))
    return [{ label: 'All', count: skills.length }, ...[...counts].map(([label, count]) => ({ label, count }))]
  }, [skills])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return skills
      .filter((skill) => category === 'All' || (skill.category || 'Other') === category)
      .filter((skill) => !needle || [skill.name, skill.category, skill.summary, ...(skill.tools ?? [])].some((v) => v?.toLowerCase().includes(needle)))
      .sort(SORTS[sort].compare)
  }, [skills, category, query, sort])

  if (skills.length === 0) {
    return <div className="cx-empty"><strong>Skills coming soon</strong><span>The full toolkit will be listed here.</span></div>
  }

  return (
    <>
      <FilterBar
        id="skills"
        options={options}
        active={category}
        onChange={setCategory}
        query={query}
        onQuery={setQuery}
        placeholder="Search skills and tools…"
        resultLabel={`Showing ${visible.length} of ${skills.length} skills`}
      />
      <div className="sk-toolbar">
        <div className="sk-sort" role="group" aria-label="Sort skills">
          <span>Sort by</span>
          {(Object.keys(SORTS) as SortKey[]).map((key) => (
            <button key={key} type="button" aria-pressed={sort === key} className={sort === key ? 'is-active' : ''} onClick={() => setSort(key)}>{SORTS[key].label}</button>
          ))}
        </div>
        <div className="sk-view" role="group" aria-label="Layout">
          <button type="button" aria-pressed={view === 'grid'} className={view === 'grid' ? 'is-active' : ''} onClick={() => setView('grid')}><LayoutGrid size={15} aria-hidden="true" /> Grid</button>
          <button type="button" aria-pressed={view === 'list'} className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')}><List size={15} aria-hidden="true" /> List</button>
        </div>
      </div>
      {visible.length === 0 ? (
        <div className="cx-empty">
          <strong>No matching skills</strong>
          <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={() => { setCategory('All'); setQuery('') }}>Reset filters</button>
        </div>
      ) : view === 'list' ? (
        <motion.ol layout className="sk-list">
          <AnimatePresence mode="popLayout">
            {visible.map((skill) => (
              <motion.li key={skill._id} {...gridItemMotion}><SkillRow skill={skill} /></motion.li>
            ))}
          </AnimatePresence>
        </motion.ol>
      ) : (
        <motion.div layout className="cx-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((skill) => (
              <motion.div key={skill._id} {...gridItemMotion}>
                <SkillCard skill={skill} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
