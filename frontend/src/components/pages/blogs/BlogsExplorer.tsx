'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FilterBar, gridItemMotion } from '@/components/shared/FilterBar'
import type { Blog } from '@/lib/types'
import BlogCard from './BlogCard'

export default function BlogsExplorer({ posts }: { posts: Blog[] }) {
  const [tag, setTag] = useState('All')
  const [query, setQuery] = useState('')

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    posts.forEach((post) => post.tags?.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
    return [{ label: 'All', count: posts.length }, // Only the most-used tags: a post with 20 tags would otherwise flood the filter row.
      ...[...counts].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([label, count]) => ({ label, count }))]
  }, [posts])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return posts
      .filter((post) => tag === 'All' || post.tags?.includes(tag))
      .filter((post) => !needle || [post.title, post.excerpt, post.content, ...(post.tags ?? [])].some((v) => v?.toLowerCase().includes(needle)))
  }, [posts, tag, query])

  return (
    <>
      <FilterBar
        id="blogs"
        options={options}
        active={tag}
        onChange={setTag}
        query={query}
        onQuery={setQuery}
        placeholder="Search articles…"
        resultLabel={`Showing ${visible.length} of ${posts.length} articles`}
      />
      {visible.length === 0 ? (
        <div className="cx-empty">
          <strong>No matching articles</strong>
          <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={() => { setTag('All'); setQuery('') }}>Reset filters</button>
        </div>
      ) : (
        <motion.div layout className="cx-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((post) => (
              <motion.div key={post._id} {...gridItemMotion}>
                <BlogCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
