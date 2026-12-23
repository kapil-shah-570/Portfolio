'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { BookOpen, Hammer, Lightbulb, RefreshCw } from 'lucide-react'

const steps = [
  { icon: BookOpen, title: 'Fundamentals first', text: 'Algorithms, data structures and system design: the foundations that make every framework easier to learn.' },
  { icon: Hammer, title: 'Learn by building', text: 'Every new concept turns into a project, so knowledge becomes working software rather than notes.' },
  { icon: RefreshCw, title: 'Stay current', text: 'Courses, documentation and certifications keep my skills in step with how the industry actually works.' },
  { icon: Lightbulb, title: 'Teach to master', text: 'Writing and explaining what I learn is how I find the gaps and close them, which starts the loop again.' },
]

const STEP_MS = 3200

/**
 * "How I learn" as a loop: four steps around a rotating ring. The active step
 * advances on its own (while on screen) and a pulse travels along the ring to it;
 * clicking or focusing a step selects it and pauses the loop.
 */
export default function LearningLoop() {
  const [active, setActive] = useState(0)
  // Quarter turns travelled by the pulse, so it always moves forward (also from step 4 back to 1).
  const [turn, setTurn] = useState(0)
  const [paused, setPaused] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let onScreen = false
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting }, { threshold: 0.3 })
    observer.observe(root)
    const timer = window.setInterval(() => {
      if (!onScreen || document.visibilityState !== 'visible') return
      setActive((index) => (index + 1) % steps.length)
      setTurn((value) => value + 1)
    }, STEP_MS)
    return () => { window.clearInterval(timer); observer.disconnect() }
  }, [paused])

  const select = (index: number) => {
    setTurn((value) => value + ((index - active + steps.length) % steps.length))
    setActive(index)
    setPaused(true)
  }

  const current = steps[active]
  const CurrentIcon = current.icon

  return (
    <div ref={rootRef} className="ll" style={{ '--ll-step': active, '--ll-turn': turn } as CSSProperties}>
      <div className="ll-wheel">
        <svg className="ll-svg" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <linearGradient id="ll-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          <circle className="ll-track" cx="100" cy="100" r="76" />
          <circle className="ll-dash" cx="100" cy="100" r="76" />
          <circle className="ll-progress" cx="100" cy="100" r="76" />
          <g className="ll-pulse"><circle cx="100" cy="24" r="4.5" /></g>
        </svg>
        <div className="ll-core" aria-hidden="true">
          <span className="ll-core-icon" key={active}><CurrentIcon size={26} /></span>
          <small>Step {active + 1} of {steps.length}</small>
        </div>
        {steps.map((step, index) => {
          const Icon = step.icon
          return (
            <button
              key={step.title}
              type="button"
              className={`ll-node ll-node-${index}${index === active ? ' is-active' : ''}${index < active ? ' is-done' : ''}`}
              aria-pressed={index === active}
              aria-label={`${index + 1}. ${step.title}`}
              onClick={() => select(index)}
            >
              <Icon size={18} aria-hidden="true" />
              <span className="ll-node-label">{step.title}</span>
            </button>
          )
        })}
      </div>

      <div className="ll-panel" aria-live="polite">
        <span className="ll-panel-num">{String(active + 1).padStart(2, '0')}</span>
        <h3 key={`t-${active}`} className="ll-panel-title">{current.title}</h3>
        <p key={`p-${active}`} className="ll-panel-text">{current.text}</p>
        <div className="ll-bars" aria-hidden="true">
          {steps.map((step, index) => (
            <span key={step.title} className={index === active ? (paused ? 'is-active is-paused' : 'is-active') : index < active ? 'is-done' : undefined} />
          ))}
        </div>
        {paused && <button type="button" className="ll-resume" onClick={() => setPaused(false)}>Resume the loop ↻</button>}
      </div>
    </div>
  )
}
