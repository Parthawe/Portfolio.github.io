import { useEffect, useRef, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { getProject, isHiddenProject, isRequestAccessProject } from '../data/projects'

const entries = [
  ['jugalbandi', 'A human musician and a set of mechanical instruments play a duet.'],
  ['said-over-dinner', 'Two people turn meal memories into a shared illustrated dish.'],
  ['the-omakase', 'Two players share a sushi arcade cabinet with custom controllers.'],
  ['sea-of-salt', 'A salt mill grinds real salt as a visitor advances a folktale.'],
  ['moniac-machine', 'A 1949 hydraulic computer becomes a playable model of the economy.'],
  ['making-of-time', 'A sundial, a mechanical watch study, and a software clock make time visible in different ways.'],
  ['revolving-stage', 'A 15-foot revolving platform changes the scene in full view of the audience.'],
  ['typeface', 'A vector editor lets you drag Bézier points on the original Butler’s Slice glyphs.'],
  ['drowning', 'A greenhouse scale model tests how light and materials shape a theatre set.'],
  ['dumb-waiter-set-design', 'A scale model of the basement where Pinter’s two hitmen wait for orders.'],
  ['sculpture', 'An early figurative sculpture project, from armature studies to the finished piece.'],
] as const

const archive = entries.flatMap(([slug, caption]) => {
  const project = getProject(slug)
  return project && !isHiddenProject(project) && !isRequestAccessProject(project)
    ? [{ project, caption }]
    : []
})
const batchSize = 3
let lastLimit = batchSize

export default function MitProjectArchive() {
  const [limit, setLimit] = useState(() => lastLimit)
  const grid = useRef<HTMLUListElement>(null)
  const loadMore = useRef<HTMLButtonElement>(null)
  const focusIndex = useRef<number | null>(null)
  const visibleCount = Math.min(limit, archive.length)
  const hasMore = visibleCount < archive.length

  useEffect(() => {
    lastLimit = limit
    if (focusIndex.current === null) return
    grid.current?.children[focusIndex.current]?.querySelector('a')?.focus()
    focusIndex.current = null
  }, [limit])

  useEffect(() => {
    const button = loadMore.current
    if (!hasMore || !button || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || document.activeElement === button) return
      observer.disconnect()
      setLimit(current => current === limit ? current + batchSize : current)
    }, { rootMargin: '0px 0px 160px' })
    observer.observe(button)
    return () => observer.disconnect()
  }, [hasMore, limit])

  return (
    <section id="archive" className="lp-project-archive mit-archive" tabIndex={-1} aria-labelledby="mit-archive-heading">
      <h2 className="lp-section-label" id="mit-archive-heading">Project archive</h2>
      <ul id="mit-archive-projects" className="lp-project-archive-grid" ref={grid}>
        {archive.slice(0, visibleCount).map(({ project, caption }) => (
          <li key={project.slug}>
            <ProjectCard
              slug={project.slug}
              name={project.name}
              image={project.image}
              tag={project.tag}
              year={project.year}
              coverShape="square"
            />
            <p className="mit-archive-caption">{caption}</p>
          </li>
        ))}
      </ul>
      <div className="mit-archive-progress">
        <p role="status">{visibleCount} of {archive.length} projects</p>
        {hasMore && (
          <button
            type="button"
            className="ch-work-link"
            ref={loadMore}
            aria-controls="mit-archive-projects"
            onClick={() => {
              focusIndex.current = visibleCount
              setLimit(current => current + batchSize)
            }}
          >
            Load more projects
          </button>
        )}
      </div>
    </section>
  )
}
