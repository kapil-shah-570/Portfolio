import Link from 'next/link'
import { ArrowRight, Compass, Eye } from 'lucide-react'
import { getPhotos, serverGet } from '@/lib/api'
import type { About, Hero, Profile, Project } from '@/lib/types'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { CtaBand } from '@/components/shared/CtaBand'
import { Scene3D } from '@/components/visual/Scene3D'
import { TiltCard } from '@/components/visual/TiltCard'
import { ImageOrbs } from '@/components/visual/ImageOrbs'
import { ImageCycler } from '@/components/visual/ImageCycler'
import TechnicalSkillsSection from '@/components/pages/home/sections/TechnicalSkillsSection'
import DevelopmentWorkflow from './sections/DevelopmentWorkflow'
import DevelopmentApproach from './sections/DevelopmentApproach'
import ProjectsSection from './sections/ProjectsSection'
import ProfessionalGoals from './sections/ProfessionalGoals'

export default async function AboutPage() {
  const [about, profile, hero, projects, photos] = await Promise.all([
    serverGet<About>('/about'),
    serverGet<Profile>('/profile'),
    serverGet<Hero>('/hero'),
    serverGet<Project[]>('/projects'),
    getPhotos('about'),
  ])
  const [intro, ...story] = about.paragraphs ?? []
  const [firstStat, secondStat] = hero.stats

  return (
    <>
      {/* HERO */}
      <section className="sx-page-hero about-hero overflow-hidden" aria-labelledby="about-heading">
        <div className="container-x sx-page-hero-grid">
          <div className="hero-copy-enter">
            <span className="eyebrow">About me</span>
            <h1 id="about-heading" className="sx-page-title">{about.heading}</h1>
            <p className="sx-lead">{about.subheading || profile.role}</p>
            {intro && <p className="sx-text">{intro}</p>}

            <dl className="sx-facts">
              <div className="sx-fact"><dt>Based in</dt><dd>{profile.location ?? 'Nepal'}</dd></div>
              <div className="sx-fact"><dt>Focus</dt><dd>Full-stack web & mobile</dd></div>
              <div className="sx-fact"><dt>Status</dt><dd>Open to opportunities</dd></div>
            </dl>

            <div className="sx-hero-actions">
              <Link href="/contact" className="btn btn-primary">Work with me <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/projects" className="btn btn-ghost">See my projects</Link>
            </div>
          </div>

          <Scene3D className="about3d" intensity={12}>
            <div className="about3d-stage" data-stage>
              <div className="about3d-back" aria-hidden="true" />
              <figure className="about3d-frame">
                {/* Photos from the admin ("Site images", placement: About page) swap every few seconds. */}
                <ImageCycler
                  className="about3d-cycler"
                  images={photos.map((photo) => ({ src: photo.image, alt: photo.title, focus: photo.focus }))}
                  interval={4500}
                  eager
                />
                <ImageOrbs />
              </figure>
              {firstStat && (
                <div className="about3d-badge about3d-badge-a">
                  <strong>{firstStat.value}</strong><span>{firstStat.label}</span>
                </div>
              )}
              {secondStat && (
                <div className="about3d-badge about3d-badge-b">
                  <strong>{secondStat.value}</strong><span>{secondStat.label}</span>
                </div>
              )}
            </div>
          </Scene3D>
        </div>
      </section>

      {/* STORY */}
      {(story.length > 0 || (about.highlights?.length ?? 0) > 0) && (
        <section className="sx-section" aria-labelledby="story-heading">
          <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
            <div data-reveal>
              <p className="sx-kicker">My story</p>
              <h2 id="story-heading" className="sx-title">Engineering with a <span className="sx-gradient-text">product mindset.</span></h2>
              {story.map((paragraph) => <p key={paragraph.slice(0, 40)} className="sx-text">{paragraph}</p>)}
            </div>
            {(about.highlights?.length ?? 0) > 0 && (
              <TiltCard>
                <div className="sx-card p-7 sm:p-9">
                  <p className="sx-kicker">What I bring</p>
                  <ul className="sx-list">
                    {about.highlights?.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                  <Link href="/contact" className="sx-more">Ask for my CV →</Link>
                </div>
              </TiltCard>
            )}
          </div>
        </section>
      )}

      {/* MISSION & VISION */}
      {(about.mission || about.vision) && (
        <section className="sx-section sx-section-tight" aria-label="Mission and vision">
          <div className="container-x grid gap-5 md:grid-cols-2">
            {about.mission && (
              <TiltCard>
                <article className="sx-card sx-statement">
                  <span className="sx-icon"><Compass size={21} aria-hidden="true" /></span>
                  <h3>Mission</h3>
                  <p>{about.mission}</p>
                </article>
              </TiltCard>
            )}
            {about.vision && (
              <TiltCard>
                <article className="sx-card sx-statement">
                  <span className="sx-icon"><Eye size={21} aria-hidden="true" /></span>
                  <h3>Vision</h3>
                  <p>{about.vision}</p>
                </article>
              </TiltCard>
            )}
          </div>
        </section>
      )}

      {/* VALUES */}
      {(about.values?.length ?? 0) > 0 && (
        <section className="sx-section" aria-labelledby="values-heading">
          <div className="container-x">
            <SectionIntro id="values-heading" kicker="Values" title="What I value in my work" />
            <div className="grid sx-grid sx-grid-3">
              {about.values?.map((v, index) => (
                <TiltCard key={v.title}>
                  <article className="sx-card">
                    <span className="sx-step-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{v.title}</h3>
                    <p>{v.description}</p>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}

      <TechnicalSkillsSection />
      <DevelopmentWorkflow />
      <DevelopmentApproach />
      <ProjectsSection projects={projects} />
      <ProfessionalGoals />
      <CtaBand
        title="Let’s build something meaningful."
        text="Have a project idea, a collaboration, or a role in mind? I’d be glad to talk it through."
        email={profile.email}
        socials={profile.socials}
      />
    </>
  )
}
