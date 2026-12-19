import { useRef, useState } from 'react'
import './work-connections.css'

const projects = {
  breakgen: {
    title: 'BreakGen',
    image: '/Assets/Projects/Keyboard/photos/breakgen-demo-live.png',
    alt: 'BreakGen’s digital keyboard layout and preview workspace',
    description: 'A thesis platform for designing a keyboard around how you want it to feel and work.',
    href: 'https://itp.nyu.edu/thesis/archive/2025/11788-parth-pawar/',
    link: 'Read the BreakGen thesis case study',
    related: 'jugalbandi',
    reason: 'BreakGen lets a maker design how keys feel. In Jugalbandi, touching the Hexa-18 gives the performer a way to call on acoustic instruments that answer in sound.',
  },
  jugalbandi: {
    title: 'Jugalbandi',
    image: '/Assets/Projects/Jugalbandi/Photos/538A3938_nsquare_23.webp',
    alt: 'The top and sensor faces of the Hexa-18 controller',
    description: 'A performance in which a musician plays a controller alongside mechanical acoustic instruments.',
    href: '/jugalbandi',
    link: 'Read the Jugalbandi case study',
    related: 'breakgen',
    reason: 'Jugalbandi makes a physical gesture part of a musical exchange. BreakGen approaches touch from the design side, letting people choose switch feel and shape the keyboard they will use.',
  },
} as const

type ProjectKey = keyof typeof projects
const projectKeys: ProjectKey[] = ['breakgen', 'jugalbandi']

export default function WorkConnections() {
  const [selection, setSelection] = useState<ProjectKey | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const selected = selection ? projects[selection] : null

  return (
    <section
      className="work-connections"
      aria-labelledby="work-connections-title"
      onKeyDown={event => {
        if (event.key !== 'Escape' || !selection) return
        event.preventDefault()
        setSelection(null)
        opener.current?.focus()
      }}
    >
      <h2 id="work-connections-title">Explore connections</h2>
      <p>Choose a project to see how touch connects it to another piece of work.</p>
      <div className="work-connections-content">
        <ul className="work-connections-projects">
          {projectKeys.map(key => {
            const project = projects[key]
            return (
              <li key={key}>
                <button
                  className="work-connections-choice"
                  type="button"
                  aria-expanded={selection === key}
                  aria-controls="work-connections-result"
                  aria-label={`Explore ${project.title} connections`}
                  onClick={event => {
                    opener.current = event.currentTarget
                    setSelection(selection === key ? null : key)
                  }}
                >
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span>{project.title}</span>
                </button>
                <p>{project.description}</p>
                <a href={project.href}>{project.link}</a>
              </li>
            )
          })}
        </ul>
        <div id="work-connections-result" className="work-connections-result" aria-live="polite">
          {selected && (
            <div className="work-connections-related">
              <h3>{selected.title} and {projects[selected.related].title}</h3>
              <p>{selected.reason}</p>
              <a href={projects[selected.related].href}>{projects[selected.related].link}</a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
