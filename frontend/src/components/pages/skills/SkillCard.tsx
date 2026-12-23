import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import { RingMeter } from '@/components/visual/RingMeter'
import { TiltCard } from '@/components/visual/TiltCard'
import type { Skill } from '@/lib/types'

export const levelLabel = (level: number) => level >= 85 ? 'Expert' : level >= 70 ? 'Advanced' : level >= 50 ? 'Proficient' : 'Learning'
const LEVELS = ['Learning', 'Proficient', 'Advanced', 'Expert']
const levelStep = (level: number) => LEVELS.indexOf(levelLabel(level)) + 1

/** Four-step level indicator: filled steps up to the skill's level band. */
export function LevelSteps({ level }: { level: number }) {
  const step = levelStep(level)
  return (
    <span className="sk-steps" aria-label={`Level: ${levelLabel(level)}`}>
      <span className="sk-steps-bar" aria-hidden="true">{LEVELS.map((name, index) => <i key={name} className={index < step ? 'is-on' : ''} />)}</span>
      <b>{levelLabel(level)}</b>
    </span>
  )
}

const yearsText = (years?: number) => years ? `${years} ${years === 1 ? 'yr' : 'yrs'}` : ''

export default function SkillCard({ skill }: { skill: Skill }) {
  const tools = skill.tools ?? []
  return (
    <TiltCard>
      <Link href={`/skills/${skill.slug}`} className="sx-card-link" aria-label={`${skill.name}: view details`}>
        <article className="sx-card sk-card">
          <span className="sk-glow" aria-hidden="true" />
          <div className="sk-head">
            <span className="sk-icon" aria-hidden="true">{skill.icon || skill.name.slice(0, 1)}</span>
            <RingMeter value={skill.level} size={64} label={`${skill.name} proficiency ${skill.level} percent`} />
          </div>
          <div className="sk-meta">
            <span className="sk-category">{skill.category}</span>
            {skill.yearsOfExperience ? <span className="sk-years"><Clock size={12} aria-hidden="true" /> {yearsText(skill.yearsOfExperience)}</span> : null}
          </div>
          <h3 className="sk-name">{skill.name}</h3>
          <LevelSteps level={skill.level} />
          {skill.summary && <p className="sk-text line-clamp-2">{skill.summary}</p>}
          {tools.length > 0 && (
            <ul className="pc-tags" aria-label="Tools">
              {tools.slice(0, 4).map((tool) => <li key={tool}>{tool}</li>)}
              {tools.length > 4 && <li className="is-more">+{tools.length - 4}</li>}
            </ul>
          )}
          <div className="pc-footer">
            <span className="pc-cta">View details <ArrowUpRight size={15} aria-hidden="true" /></span>
          </div>
        </article>
      </Link>
    </TiltCard>
  )
}

/** Compact row for the list view. */
export function SkillRow({ skill }: { skill: Skill }) {
  return (
    <Link href={`/skills/${skill.slug}`} className="sk-row" aria-label={`${skill.name}, ${levelLabel(skill.level)}, ${skill.level} percent: view details`}>
      <span className="sk-icon is-small" aria-hidden="true">{skill.icon || skill.name.slice(0, 1)}</span>
      <span className="sk-row-name"><strong>{skill.name}</strong><small>{skill.category}{skill.yearsOfExperience ? ` · ${yearsText(skill.yearsOfExperience)}` : ''}</small></span>
      <span className="sk-row-meter" aria-hidden="true"><span style={{ width: `${skill.level}%` }} /></span>
      <span className="sk-row-level">{skill.level}%</span>
      <LevelSteps level={skill.level} />
      <span className="sk-row-tools" aria-hidden="true">{(skill.tools ?? []).slice(0, 3).join(' · ')}</span>
      <ArrowUpRight size={16} className="sk-row-arrow" aria-hidden="true" />
    </Link>
  )
}
