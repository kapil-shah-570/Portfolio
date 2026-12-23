import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getPhotos, serverGet } from '@/lib/api'
import type { Blog, Experience, Hero, Profile, Project, Skill } from '@/lib/types'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { CtaBand } from '@/components/shared/CtaBand'
import { HeroVisual } from '@/components/visual/HeroVisual'
import ProjectCard from '@/components/pages/projects/ProjectCard'
import BlogCard from '@/components/pages/blogs/BlogCard'
import { TechMarquee } from '@/components/visual/TechMarquee'
import { TiltCard } from '@/components/visual/TiltCard'
import { CountUp } from '@/components/visual/CountUp'
import AboutMeSection from './sections/AboutMeSection'
import ServicesSection from './sections/ServicesSection'
import TechnicalSkillsSection from './sections/TechnicalSkillsSection'
import WorkflowSection from './sections/WorkflowSection'

function ViewAll({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="btn btn-ghost btn-sm">
      {label} <ArrowRight size={15} aria-hidden="true" />
    </Link>
  )
}

export default async function HomePage() {
  const [hero, profile, skills, projects, experiences, blogs, photos] = await Promise.all([
    serverGet<Hero>('/hero'),
    serverGet<Profile>('/profile'),
    serverGet<Skill[]>('/skills'),
    serverGet<Project[]>('/projects'),
    serverGet<Experience[]>('/experiences'),
    serverGet<Blog[]>('/blogs'),
    getPhotos('home'),
  ])

  // Featured projects first; fall back to the most recent ones so the section is never empty.
  const featured = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].slice(0, 3)
  const heroProjects = projects.filter((project) => Boolean(project.image))
    .sort((left, right) => Number(Boolean(right.featured)) - Number(Boolean(left.featured)))
  const latest = blogs.filter((b) => b.published !== false).slice(0, 3)
  const recentExp = experiences.slice(0, 3)
  const topSkills = [...skills].sort((a, b) => b.level - a.level).slice(0, 6)

  return (
    <>
      {/* HERO */}
      <section className="landing-hero relative isolate overflow-hidden" aria-labelledby="hero-heading">
        <div className="container-x landing-hero-inner grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] xl:gap-16">
          <div className="hero-copy-enter">
            {hero.badge && (
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white">
                <span className="status-dot" aria-hidden="true" />
                {hero.badge}
              </div>
            )}

            <h1 id="hero-heading" className="landing-hero-title max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl">
              {hero.title}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-neutral-400 md:text-lg">{hero.subtitle}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href={hero.ctaPrimary.to} className="btn btn-primary group">
                {hero.ctaPrimary.label}
                <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href={hero.ctaSecondary.to} className="btn btn-ghost">{hero.ctaSecondary.label}</Link>
            </div>

            <dl className="hero-stats">
              {hero.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <strong><CountUp value={s.value} /></strong>
                    <span aria-hidden="true">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroVisual projects={heroProjects} photos={photos} />
        </div>
      </section>

      <TechMarquee />

      <AboutMeSection />
      <ServicesSection />

      {/* FEATURED PROJECTS */}
      {featured.length > 0 && (
        <section className="sx-section" aria-labelledby="projects-heading">
          <div className="container-x">
            <SectionIntro
              id="projects-heading"
              kicker="Selected work"
              title={<>Featured <span className="sx-gradient-text">projects.</span></>}
              text="A few products I have designed, built, and shipped."
              action={<ViewAll href="/projects" label="All projects" />}
            />
            <div className="grid sx-grid sx-grid-3">
              {featured.map((p, index) => <ProjectCard key={p._id} project={p} index={index} />)}
            </div>
          </div>
        </section>
      )}

      <TechnicalSkillsSection />

      {/* PROFICIENCY (from the CMS) */}
      {topSkills.length > 0 && (
        <section className="sx-section sx-section-tight" aria-labelledby="proficiency-heading">
          <div className="container-x">
            <SectionIntro
              id="proficiency-heading"
              kicker="Proficiency"
              title="Where I’m strongest"
              action={<ViewAll href="/skills" label="All skills" />}
            />
            <div className="grid sx-grid sx-grid-3">
              {topSkills.map((s) => (
                <TiltCard key={s._id}>
                  <Link href={`/skills/${s.slug}`} className="sx-card-link">
                    <article className="sx-card">
                      <div className="sx-card-top">
                        <span className="sx-icon" aria-hidden="true">{s.icon || s.name.slice(0, 1)}</span>
                        <span className="sx-index">{s.level}%</span>
                      </div>
                      <h3>{s.name}</h3>
                      <p>{s.category}</p>
                      <div className="sx-meter" role="img" aria-label={`${s.name} proficiency ${s.level} percent`}>
                        <span style={{ width: `${Math.min(100, Math.max(0, s.level))}%` }} />
                      </div>
                    </article>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EXPERIENCE */}
      {recentExp.length > 0 && (
        <section className="sx-section sx-section-tight" aria-labelledby="experience-heading">
          <div className="container-x">
            <SectionIntro
              id="experience-heading"
              kicker="Experience"
              title="Where I’ve worked"
              action={<ViewAll href="/experiences" label="All roles" />}
            />
            <div className="grid sx-grid sx-grid-3">
              {recentExp.map((e) => (
                <TiltCard key={e._id}>
                  <Link href={`/experiences/${e.slug}`} className="sx-card-link">
                    <article className="sx-card">
                      <div className="sx-card-top">
                        {e.companyLogo
                          ? <img src={e.companyLogo} alt="" className="h-11 w-11 rounded-xl object-cover" />
                          : <span className="sx-icon" aria-hidden="true">{e.company.slice(0, 1)}</span>}
                        <span className="sx-index">{e.startDate} — {e.current ? 'Present' : e.endDate || 'Present'}</span>
                      </div>
                      <h3>{e.title}</h3>
                      <p>{e.company}{e.type ? ` · ${e.type}` : ''}</p>
                      {e.summary && <p className="line-clamp-3">{e.summary}</p>}
                    </article>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}

      <WorkflowSection />

      {/* BLOG */}
      {latest.length > 0 && (
        <section className="sx-section sx-section-tight" aria-labelledby="blog-heading">
          <div className="container-x">
            <SectionIntro
              id="blog-heading"
              kicker="Writing"
              title="From the blog"
              action={<ViewAll href="/blogs" label="All posts" />}
            />
            <div className="grid sx-grid sx-grid-3">
              {latest.map((b) => <BlogCard key={b._id} post={b} />)}
            </div>
          </div>
        </section>
      )}

      <CtaBand email={profile.email} />
    </>
  )
}
