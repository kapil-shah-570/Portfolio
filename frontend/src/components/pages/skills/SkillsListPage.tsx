import { serverGet } from '@/lib/api'
import type { Skill } from '@/lib/types'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { CtaBand } from '@/components/shared/CtaBand'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { SkillGlobe, type GlobeWord } from '@/components/visual/SkillGlobe'
import { TiltCard } from '@/components/visual/TiltCard'
import ProficiencyChart from './ProficiencyChart'
import SkillsExplorer from './SkillsExplorer'

const fallbackSphere = ['React', 'JavaScript', 'HTML', 'CSS', 'Redux', 'Kubernetes', 'CI/CD', 'Figma', 'Python', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind', 'Flutter', 'Docker', 'AWS', 'Git', 'GSAP', 'Firebase', 'Linux', 'REST']

export default async function SkillsListPage() {
  const skills = await serverGet<Skill[]>('/skills')
  const sorted = [...skills].sort((a, b) => b.level - a.level)
  // Globe words: core skills (linked, with their level), then their tools, then common stack words.
  const globeWords: GlobeWord[] = []
  const seen = new Set<string>()
  const addWord = (word: GlobeWord) => {
    const key = word.label.trim().toLowerCase()
    if (!key || seen.has(key)) return
    seen.add(key)
    globeWords.push(word)
  }
  sorted.forEach((skill) => addWord({ label: skill.name, category: skill.category || 'Other', core: true, level: skill.level, href: `/skills/${skill.slug}` }))
  sorted.forEach((skill) => (skill.tools ?? []).forEach((tool) => addWord({ label: tool, category: skill.category || 'Other' })))
  fallbackSphere.forEach((label) => addWord({ label, category: 'Stack' }))
  const maxYears = Math.max(0, ...skills.map((s) => s.yearsOfExperience ?? 0))

  // Per-category summary: how many skills, average level, the strongest skill.
  const categories = [...skills.reduce((map, skill) => {
    const key = skill.category || 'Other'
    map.set(key, [...(map.get(key) ?? []), skill])
    return map
  }, new Map<string, Skill[]>())].map(([name, items]) => ({
    name,
    count: items.length,
    average: Math.round(items.reduce((sum, s) => sum + s.level, 0) / items.length),
    top: [...items].sort((a, b) => b.level - a.level)[0],
  })).sort((a, b) => b.average - a.average)

  // Toolbox: every tool listed on a skill, grouped by the skill's category.
  const toolbox = categories.map((category) => ({
    name: category.name,
    tools: [...new Set(skills.filter((s) => (s.category || 'Other') === category.name).flatMap((s) => s.tools ?? []))],
  })).filter((group) => group.tools.length > 0)
  const toolCount = new Set(toolbox.flatMap((group) => group.tools)).size

  return (
    <>
      <CollectionHero
        id="skills-heading"
        kicker="Skills"
        title={<>A toolkit for the <span className="sx-gradient-text">whole stack.</span></>}
        text="Languages, frameworks, and platforms I use to design, build, and run production software."
        stats={[
          { value: String(skills.length), label: skills.length === 1 ? 'Core skill' : 'Core skills' },
          { value: String(toolCount), label: 'Tools & libraries' },
          { value: `${maxYears}+`, label: 'Years in practice' },
        ]}
        visual={<SkillGlobe words={globeWords} />}
      />

      {skills.length > 0 && (
        <section className="sx-section sx-section-tight" aria-labelledby="proficiency-heading">
          <div className="container-x">
            <SectionIntro id="proficiency-heading" kicker="At a glance" title="Proficiency overview" text="Self-assessed proficiency, highest first. Hover a bar for details or click it to open the skill." />
            <div className="pf-layout">
              <div className="sx-card pf-card" data-reveal><ProficiencyChart skills={skills} /></div>
              <div className="pf-cats">
                {categories.map((category) => (
                  <TiltCard key={category.name}>
                    <div className="sx-card pf-cat">
                      <div className="pf-cat-head">
                        <span>{category.name}</span>
                        <small>{category.count} {category.count === 1 ? 'skill' : 'skills'}</small>
                      </div>
                      <strong>{category.average}<em>%</em></strong>
                      <small className="pf-cat-sub">avg. · strongest: {category.top.name}</small>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="sx-section sx-section-tight" aria-labelledby="all-skills-heading">
        <div className="container-x">
          <SectionIntro id="all-skills-heading" kicker="Explore" title="Every skill in detail" />
          <div className="mt-8"><SkillsExplorer skills={sorted} /></div>
        </div>
      </section>

      {toolbox.length > 0 && (
        <section className="sx-section sx-section-tight" aria-labelledby="toolbox-heading">
          <div className="container-x">
            <SectionIntro id="toolbox-heading" kicker="Toolbox" title="Tools I reach for" text="The libraries, services and apps behind each area." />
            <div className="tb-grid">
              {toolbox.map((group, index) => (
                <div key={group.name} className="sx-card tb-group" data-reveal>
                  <p className="tb-title"><span>{String(index + 1).padStart(2, '0')}</span>{group.name}</p>
                  <ul className="tb-tools">
                    {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title="Need these skills on your project?" text="From the first component to the production pipeline, I can help you build it." />
    </>
  )
}
