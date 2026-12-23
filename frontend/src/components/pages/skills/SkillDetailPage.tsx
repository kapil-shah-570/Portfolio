import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { serverGet, serverGetBySlug } from '@/lib/api'
import type { Skill } from '@/lib/types'
import { DetailHero, DetailSection } from '@/components/shared/DetailHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Frame3D } from '@/components/visual/Frame3D'
import { RingMeter } from '@/components/visual/RingMeter'
import SkillCard, { levelLabel } from './SkillCard'

export async function getPageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const skill = await serverGetBySlug<Skill>('skills', slug)
  return { title: skill ? `${skill.name} — Skills` : 'Skill', description: skill?.summary }
}

export default async function SkillDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const skill = await serverGetBySlug<Skill>('skills', slug)
  if (!skill) notFound()

  const all = await serverGet<Skill[]>('/skills')
  const related = [
    ...all.filter((item) => item.category === skill.category && item.slug !== skill.slug),
    ...all.filter((item) => item.category !== skill.category),
  ].slice(0, 3)
  const years = skill.yearsOfExperience != null ? `${skill.yearsOfExperience} ${skill.yearsOfExperience === 1 ? 'year' : 'years'}` : undefined
  const facts = [
    ['Category', skill.category],
    ['Proficiency', `${skill.level}% · ${levelLabel(skill.level)}`],
    ['Experience', years],
    ['Tools', skill.tools?.length ? String(skill.tools.length) : undefined],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]))

  return (
    <>
      <DetailHero
        back={{ href: '/skills', label: 'Skills' }}
        kicker={skill.category}
        title={skill.name}
        lead={skill.summary && <p>{skill.summary}</p>}
        meta={<><span className="cx-level">{levelLabel(skill.level)}</span>{years && <span className="sx-chip">{years} of experience</span>}</>}
        visual={
          <Frame3D chips={skill.tools ?? []}>
            <div className="cert-placeholder">
              <span className="text-7xl !tracking-normal !normal-case" aria-hidden="true">{skill.icon || skill.name.slice(0, 1)}</span>
              <RingMeter value={skill.level} size={128} label={`${skill.name} proficiency ${skill.level} percent`} />
            </div>
          </Frame3D>
        }
      />

      <div className="container-x dx-body has-aside">
        <div>
          {skill.description && (
            <DetailSection kicker="Overview" title={`How I use ${skill.name}`}>
              <p className="dx-prose">{skill.description}</p>
            </DetailSection>
          )}
          {(skill.highlights?.length ?? 0) > 0 && (
            <DetailSection kicker="Depth" title="Areas of experience">
              <ul className="dx-list">{skill.highlights?.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
            </DetailSection>
          )}
          {(skill.tools?.length ?? 0) > 0 && (
            <DetailSection kicker="Ecosystem" title="Tools I pair it with">
              <div className="sx-chips">{skill.tools?.map((tool) => <span key={tool} className="sx-chip">{tool}</span>)}</div>
            </DetailSection>
          )}
          {!skill.description && !(skill.highlights?.length) && (
            <DetailSection title="More details coming soon">
              <p className="dx-prose">I am writing up how I use {skill.name} in real projects. Ask me about it in the meantime.</p>
            </DetailSection>
          )}
        </div>
        <aside className="dx-aside" aria-label="Skill facts">
          <div className="sx-card">
            <p className="sx-kicker">At a glance</p>
            <dl className="dx-facts mt-5">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <div className="sx-card">
            <h3 className="!mt-0">Need {skill.name} expertise?</h3>
            <p>Let’s discuss how it fits your project.</p>
            <Link href="/contact" className="btn btn-primary btn-sm mt-4">Get in touch <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="dx-related">
          <div className="container-x">
            <SectionIntro kicker="Toolkit" title="Related skills" />
            <div className="grid sx-grid sx-grid-3">{related.map((item) => <SkillCard key={item._id} skill={item} />)}</div>
          </div>
        </section>
      )}
    </>
  )
}
