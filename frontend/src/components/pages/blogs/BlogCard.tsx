import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Clock } from 'lucide-react'
import { TiltCard } from '@/components/visual/TiltCard'
import type { Blog } from '@/lib/types'
import { formatDate } from '@/lib/format'

/** "Oct 2026" for ISO dates; free-text dates ("19 october 2026") get each word capitalised. */
export const blogDate = (date?: string) => {
  const formatted = formatDate(date)
  return formatted === date ? (date ?? '').replace(/\b\p{L}/gu, (letter) => letter.toUpperCase()) : formatted
}

export const blogMeta = (post: Blog) => [blogDate(post.date), post.readingTime ? `${post.readingTime} min read` : ''].filter(Boolean).join(' · ')

export default function BlogCard({ post }: { post: Blog }) {
  const tag = post.tags?.find((item) => item.length <= 22) ?? post.tags?.[0]
  const date = blogDate(post.date)

  return (
    <TiltCard>
      <Link href={`/blogs/${post.slug}`} className="sx-card-link" aria-label={`${post.title}: read article`}>
        <article className="sx-card pc-card bc-card">
          <div className="pc-media">
            {post.cover
              ? <img src={post.cover} alt="" loading="lazy" />
              : (
                <div className="pc-placeholder" aria-hidden="true">
                  <span className="pc-monogram">Aa</span>
                  <span className="pc-placeholder-title">Field notes</span>
                </div>
              )}
            <span className="pc-shade" aria-hidden="true" />
            {tag && <div className="pc-badges"><span className="pc-badge">{tag}</span></div>}
            {post.readingTime ? <span className="bc-read"><Clock size={12} aria-hidden="true" /> {post.readingTime} min read</span> : null}
            <span className="pc-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
          </div>

          <div className="pc-body">
            {date && <div className="pc-meta"><CalendarDays size={13} aria-hidden="true" /><span>{date}</span></div>}
            <h3 className="pc-title line-clamp-2">{post.title}</h3>
            {post.excerpt && <p className="pc-text line-clamp-3">{post.excerpt}</p>}
            <div className="pc-footer">
              <span className="bc-author">
                <img src="/profile-picture.png" alt="" />
                <span>{post.author || 'Kapil Kumar Mahato'}</span>
              </span>
              <span className="pc-cta">Read <ArrowUpRight size={15} aria-hidden="true" /></span>
            </div>
          </div>
        </article>
      </Link>
    </TiltCard>
  )
}
