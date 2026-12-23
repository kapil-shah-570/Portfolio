import type { ReactNode } from 'react'

export function SectionIntro({
  kicker,
  title,
  text,
  action,
  id,
}: {
  kicker: string
  title: ReactNode
  text?: string
  action?: ReactNode
  id?: string
}) {
  return (
    <div className="sx-intro-row" data-reveal>
      <div className="sx-intro">
        <p className="sx-kicker">{kicker}</p>
        <h2 id={id} className="sx-title">{title}</h2>
        {text && <p className="sx-text">{text}</p>}
      </div>
      {action}
    </div>
  )
}
