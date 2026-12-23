'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { Skill } from '@/lib/types'
import { levelLabel } from './SkillCard'

const TICKS = [0, 25, 50, 75, 100]

/**
 * Sorted horizontal bars: one series (proficiency), one hue, no legend.
 * Bars grow in when scrolled into view; each row is a link with a hover/focus tooltip.
 * A visually hidden table carries the same data for screen readers.
 */
export default function ProficiencyChart({ skills }: { skills: Skill[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const rows = [...skills].sort((a, b) => b.level - a.level)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect() }
    }, { threshold: 0.25 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`pf-chart ${inView ? 'is-in' : ''}`}>
      <div className="pf-axis" aria-hidden="true">
        <span />
        <div className="pf-ticks">{TICKS.map((tick) => <span key={tick} style={{ left: `${tick}%` }}>{tick}</span>)}</div>
        <span />
      </div>
      <ol className="pf-rows" aria-hidden="true">
        {rows.map((skill, index) => (
          <li key={skill._id}>
            <Link href={`/skills/${skill.slug}`} className="pf-row" tabIndex={-1}>
              <span className="pf-label">
                <span className="pf-icon">{skill.icon || skill.name.slice(0, 1)}</span>
                <span className="pf-name"><strong>{skill.name}</strong><small>{skill.category}</small></span>
              </span>
              <span className="pf-track">
                {TICKS.slice(1, -1).map((tick) => <i key={tick} style={{ left: `${tick}%` }} />)}
                <span className="pf-bar" style={{ width: `${Math.max(0, Math.min(100, skill.level))}%`, transitionDelay: `${index * 90}ms` }} />
                <span className="pf-tip" style={{ left: `${Math.max(0, Math.min(100, skill.level))}%` }}>
                  <strong>{skill.name}</strong>
                  <span>{levelLabel(skill.level)} · {skill.level}%</span>
                  {skill.yearsOfExperience ? <span>{skill.yearsOfExperience} {skill.yearsOfExperience === 1 ? 'year' : 'years'} of practice</span> : null}
                  {(skill.tools?.length ?? 0) > 0 && <span>{skill.tools?.length} tools</span>}
                </span>
              </span>
              <span className="pf-value">{skill.level}%</span>
            </Link>
          </li>
        ))}
      </ol>
      <table className="sr-only">
        <caption>Skill proficiency, highest first</caption>
        <thead><tr><th scope="col">Skill</th><th scope="col">Category</th><th scope="col">Proficiency</th><th scope="col">Years</th></tr></thead>
        <tbody>
          {rows.map((skill) => (
            <tr key={skill._id}><th scope="row">{skill.name}</th><td>{skill.category}</td><td>{skill.level}% ({levelLabel(skill.level)})</td><td>{skill.yearsOfExperience ?? '—'}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
