'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FilterBar, gridItemMotion } from '@/components/shared/FilterBar'
import type { Project } from '@/lib/types'
import ProjectCard, { projectTech } from './ProjectCard'

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const options = useMemo(() => {
    const counts = new Map<string, number>()
    // Filter by technology: tags in the CMS are often long slogans that make poor filter labels.
    projects.forEach((project) => projectTech(project).forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1)))
    return [{ label: 'All', count: projects.length }, ...[...counts].sort((a, b) => b[1] - a[1]).map(([label, count]) => ({ label, count }))]
  }, [projects])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return projects.filter((project) => {
      if (filter !== 'All' && !projectTech(project).includes(filter)) return false
      if (!needle) return true
      return [project.title, project.description, project.client, ...(project.tags ?? []), ...(project.techStack ?? [])]
        .some((value) => value?.toLowerCase().includes(needle))
    })
  }, [projects, filter, query])

  if (projects.length === 0) {
    return <div className="cx-empty"><strong>Projects are on the way</strong><span>New case studies will be published here soon.</span></div>
  }

  return (
    <>
      <FilterBar
        id="projects"
        options={options}
        active={filter}
        onChange={setFilter}
        query={query}
        onQuery={setQuery}
        placeholder="Search projects, tech, clients…"
        resultLabel={`Showing ${visible.length} of ${projects.length} projects`}
      />
      {visible.length === 0 ? (
        <div className="cx-empty">
          <strong>No matching projects</strong>
          <span>Try another tag or search term.</span>
          <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={() => { setFilter('All'); setQuery('') }}>Reset filters</button>
        </div>
      ) : (
        <motion.div layout className="cx-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div key={project._id} {...gridItemMotion}>
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
