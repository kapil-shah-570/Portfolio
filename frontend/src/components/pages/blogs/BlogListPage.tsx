import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { serverGet } from '@/lib/api'
import type { Blog } from '@/lib/types'
import { CollectionHero } from '@/components/shared/CollectionHero'
import { CtaBand } from '@/components/shared/CtaBand'
import { WritingDesk3D } from '@/components/visual/WritingDesk3D'
import { LifecycleStairs } from '@/components/visual/LifecycleStairs'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { TiltCard } from '@/components/visual/TiltCard'
import BlogsExplorer from './BlogsExplorer'
import { blogMeta } from './BlogCard'

export default async function BlogsListPage() {
  const posts = (await serverGet<Blog[]>('/blogs'))
    .filter((b) => b.published !== false)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const [latest, ...rest] = posts
  const topics = new Set(posts.flatMap((p) => p.tags ?? []))
  const minutes = posts.reduce((sum, p) => sum + (p.readingTime ?? 0), 0)

  return (
    <>
      <CollectionHero
        id="blog-heading"
        kicker="Writing"
        title={<>Notes on building <span className="sx-gradient-text">better software.</span></>}
        text="Tutorials, lessons learned, and behind-the-scenes notes from real projects."
        stats={[
          { value: String(posts.length), label: 'Articles' },
          { value: String(topics.size), label: 'Topics' },
          { value: String(minutes), label: 'Minutes of reading' },
        ]}
        visual={(
          <WritingDesk3D
            posts={posts.map((p) => ({ title: p.title, tag: p.tags?.find((tag) => tag.length <= 18), minutes: p.readingTime }))}
            tags={[...topics].filter((tag) => tag.length <= 18)}
          />
        )}
      />

      <section className="sx-section sx-section-tight">
        <div className="container-x">
          {!latest ? (
            <div className="cx-empty"><strong>First articles are on the way</strong><span>Check back soon for tutorials and project notes.</span></div>
          ) : (
            <>
              <TiltCard>
                <Link href={`/blogs/${latest.slug}`} className="sx-card-link">
                  <article className="sx-card cx-spotlight bl-spotlight">
                    <div className="cx-spotlight-media bl-spotlight-media">
                      <span className="bl-ribbon"><span className="status-dot" aria-hidden="true" /> New</span>
                      {latest.cover
                        ? <img src={latest.cover} alt="" />
                        : <div className="home-image-placeholder" aria-hidden="true"><span>Latest article</span></div>}
                    </div>
                    <div>
                      <p className="sx-kicker">Latest article</p>
                      <h2>{latest.title}</h2>
                      <p className="sx-index !mt-3">{blogMeta(latest)}</p>
                      <p>{latest.excerpt}</p>
                      <span className="btn btn-primary mt-7">Read article <ArrowRight size={16} aria-hidden="true" /></span>
                    </div>
                  </article>
                </Link>
              </TiltCard>
              {rest.length > 0 && <BlogsExplorer posts={rest} />}
            </>
          )}
        </div>
      </section>

      <section className="sx-section sx-section-tight" aria-labelledby="blog-cycle-heading">
        <div className="container-x">
          <SectionIntro id="blog-cycle-heading" kicker="Project life cycle" title="Every project climbs the same six steps" />
          <LifecycleStairs />
        </div>
      </section>

      <CtaBand title="Want an article on something you are building?" text="Ask a question, suggest a topic, or tell me about the project. I reply to every message." />
    </>
  )
}
