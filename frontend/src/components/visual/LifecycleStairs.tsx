'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Compass, Hammer, Map as MapIcon, PenTool, Rocket, TrendingUp, type LucideIcon } from 'lucide-react'

type Stage = { icon: LucideIcon; name: string; title: string; text: string; outputs: string[] }

const STAGES: Stage[] = [
  { icon: Compass, name: 'Discover', title: 'Understand the problem', text: 'Talk to the people who will use it, agree on goals and constraints, and define what success looks like.', outputs: ['Project brief', 'Success metrics', 'User needs'] },
  { icon: MapIcon, name: 'Plan', title: 'Shape the roadmap', text: 'Break the work into milestones, choose the right stack, and sketch the architecture before writing code.', outputs: ['Roadmap', 'Architecture', 'Tech choices'] },
  { icon: PenTool, name: 'Design', title: 'Make it clear and usable', text: 'Wireframes, then a clickable prototype and a small design system, tested with real users early.', outputs: ['Wireframes', 'Prototype', 'Design system'] },
  { icon: Hammer, name: 'Build', title: 'Ship working software weekly', text: 'Frontend, backend, APIs and database built in small, reviewed increments you can try every week.', outputs: ['Features', 'APIs', 'Code reviews'] },
  { icon: Rocket, name: 'Launch', title: 'Test, secure and release', text: 'Automated tests, performance and security checks, then a smooth deploy through CI/CD.', outputs: ['QA & tests', 'CI/CD', 'Production release'] },
  { icon: TrendingUp, name: 'Grow', title: 'Measure and improve', text: 'Analytics and feedback show what to improve next, and the cycle starts again one step higher.', outputs: ['Analytics', 'Iterations', 'Maintenance'] },
]

const STEP_MS = 3400

/**
 * A project's life cycle as a big 3D staircase. When it scrolls into view the steps
 * rise one after another; then an avatar climbs from stage to stage while the panel
 * explains each one. Click a stage (on the stairs or in the list) to jump to it.
 */
export function LifecycleStairs({ avatar = '/profile-picture.png' }: { avatar?: string }) {
  const [risen, setRisen] = useState(false)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hop, setHop] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let onScreen = false
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) setRisen(true)
    }, { threshold: 0.3 })
    observer.observe(root)
    const timer = still || paused ? 0 : window.setInterval(() => {
      if (!onScreen || document.visibilityState !== 'visible') return
      setActive((index) => (index + 1) % STAGES.length)
      setHop((value) => value + 1)
    }, STEP_MS)
    return () => { observer.disconnect(); if (timer) window.clearInterval(timer) }
  }, [paused])

  const select = (index: number) => { setActive(index); setHop((value) => value + 1); setPaused(true) }
  const stage = STAGES[active]
  const StageIcon = stage.icon

  return (
    <div ref={rootRef} className={`lc${risen ? ' is-risen' : ''}`} style={{ '--a': active } as CSSProperties}>
      <div className="lc-scene">
        <div className="lc-glow" aria-hidden="true" />
        <div className="lc-floor">
          <span className="lc-shadow" aria-hidden="true" />
          {STAGES.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.name}
                className={`lc-block${index === active ? ' is-active' : ''}${index < active ? ' is-done' : ''}`}
                style={{ '--i': index } as CSSProperties}
              >
                <span className="lc-face lc-front" aria-hidden="true" />
                <span className="lc-face lc-back" aria-hidden="true" />
                <span className="lc-face lc-left" aria-hidden="true" />
                <span className="lc-face lc-right" aria-hidden="true" />
                <span className="lc-face lc-top" aria-hidden="true" />
                <button type="button" className="lc-sign" onClick={() => select(index)} aria-pressed={index === active} aria-label={`Step ${index + 1}: ${item.name}`}>
                  <Icon size={14} aria-hidden="true" />
                  <span>{item.name}</span>
                </button>
              </div>
            )
          })}
          <span className="lc-climber" aria-hidden="true">
            <span className="lc-climber-hop" key={hop}>
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative avatar */}
              <img src={avatar} alt="" />
            </span>
            <span className="lc-landing" key={`land-${hop}`} />
          </span>
          <span className="lc-flag" aria-hidden="true">🏁</span>
        </div>
      </div>

      <div className="lc-panel">
        <ol className="lc-list">
          {STAGES.map((item, index) => (
            <li key={item.name}>
              <button type="button" className={index === active ? 'is-active' : index < active ? 'is-done' : undefined} onClick={() => select(index)} aria-pressed={index === active}>
                <span>{String(index + 1).padStart(2, '0')}</span>{item.name}
              </button>
            </li>
          ))}
        </ol>
        <div className="lc-detail" aria-live="polite">
          <span className="lc-detail-icon" key={`icon-${active}`}><StageIcon size={22} aria-hidden="true" /></span>
          <p className="lc-detail-kicker">Step {active + 1} of {STAGES.length} · {stage.name}</p>
          <h3 key={`title-${active}`}>{stage.title}</h3>
          <p key={`text-${active}`} className="lc-detail-text">{stage.text}</p>
          <ul className="lc-outputs" key={`out-${active}`}>
            {stage.outputs.map((output, index) => <li key={output} style={{ '--k': index } as CSSProperties}>{output}</li>)}
          </ul>
          <div className="lc-progress" aria-hidden="true"><span /></div>
          {paused && <button type="button" className="lc-resume" onClick={() => setPaused(false)}>Keep climbing ↻</button>}
        </div>
      </div>
    </div>
  )
}
