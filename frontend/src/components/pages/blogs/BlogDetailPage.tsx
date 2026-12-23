import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { serverGet, serverGetBySlug } from '@/lib/api'
import type { Blog } from '@/lib/types'
import { DetailHero } from '@/components/shared/DetailHero'
import { SectionIntro } from '@/components/shared/SectionIntro'
import { Frame3D } from '@/components/visual/Frame3D'
import { ReadingProgress } from '@/components/visual/ReadingProgress'
import BlogCard from './BlogCard'

export async function getPageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await serverGetBySlug<Blog>('blogs', slug)
  return { title: post ? `${post.title} — Blog` : 'Post', description: post?.excerpt }
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await serverGetBySlug<Blog>('blogs', slug)
  if (!post || post.published === false) notFound()

  const all = (await serverGet<Blog[]>('/blogs')).filter((item) => item.published !== false && item.slug !== post.slug)
  const related = [
    ...all.filter((item) => item.tags?.some((tag) => post.tags?.includes(tag))),
    ...all.filter((item) => !item.tags?.some((tag) => post.tags?.includes(tag))),
  ].slice(0, 3)
  const paragraphs = String(post.content || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)

  return (
    <>
      <ReadingProgress targetId="article-body" />
      <DetailHero
        back={{ href: '/blogs', label: 'Blog' }}
        kicker={post.tags?.[0] ?? 'Article'}
        title={post.title}
        lead={post.excerpt && <p>{post.excerpt}</p>}
        meta={
          <div className="dx-byline !mt-0">
            <img className="dx-avatar" src="/profile-picture.png" alt="" />
            <span>By <strong>{post.author || 'Kapil Kumar Mahato'}</strong></span>
            {post.date && <span>· {post.date}</span>}
            {post.readingTime ? <span>· {post.readingTime} min read</span> : null}
          </div>
        }
        visual={post.cover ? <Frame3D src={post.cover} alt={`${post.title} cover`} chips={post.tags ?? []} /> : undefined}
      />

      <article id="article-body" className="container-x pb-16">
        <div className="dx-article" data-reveal>
          {paragraphs.length > 0
            ? paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
            : <p>The full article is coming soon.</p>}
          {(post.tags?.length ?? 0) > 0 && (
            <div className="sx-chips border-t border-[var(--border)] pt-6">{post.tags?.map((tag) => <span key={tag} className="sx-chip">#{tag}</span>)}</div>
          )}
          <div className="sx-card mt-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="!mt-0">Enjoyed this article?</h3>
              <p>I write about building real products. Let’s talk about yours.</p>
            </div>
            <Link href="/contact" className="btn btn-primary btn-sm">Get in touch <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <Link href="/blogs" className="btn btn-ghost btn-sm mt-8"><ArrowLeft size={15} aria-hidden="true" /> All articles</Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="dx-related">
          <div className="container-x">
            <SectionIntro kicker="Keep reading" title="More articles" />
            <div className="grid sx-grid sx-grid-3">{related.map((item) => <BlogCard key={item._id} post={item} />)}</div>
          </div>
        </section>
      )}
    </>
  )
}
