import { useMitNavigation } from '../hooks/useMitNavigation'
import { Link } from 'react-router-dom'
import mitPortfolio from '../data/mitPortfolio.json'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import ExperienceBoundary from '../components/ExperienceBoundary'
import ProjectCard from '../components/ProjectCard'
import MitProjectArchive from './MitProjectArchive'
import '../styles/landing.css'
import '../styles/ai-hero.css'
import '../styles/crypto.css'
import '../styles/mit-portfolio.css'

const CategoryAsciiArtifact = lazy(() => import('../components/CategoryAsciiArtifact'))

const enigmaLayers = [
  { name: 'Input', description: 'The shape of an A lights up on the first layer.' },
  { name: 'Middle', description: 'The next layer combines signals from those lights.' },
  { name: 'Output', description: 'One light represents the letter the network recognized.' },
]

type MitProject = {
  name: string
  image: string
  description: string
  to: string
}

type MitSupportingProject = {
  name: string
  image: string
  description: string
  /** Omit when the project has no public page yet; the entry then renders without a link. */
  to?: string
  photoAlt?: string
}

type MitGroup = {
  id: string
  name: string
  heading: string
  contribution: string
  reflection: string
  studyImage: { src: string, alt: string }
  intro: string
  guide: string
  nextLabel?: string
  next: string
  projects: MitProject[]
  supporting?: MitSupportingProject[]
}

const researchQuestion = 'How can an interactive object help a person understand an abstract idea and still ask their own questions about it?'

const groups: MitGroup[] = [
  {
    id: 'future-sketches',
    name: 'Future Sketches',
    heading: 'Tools for learning by making',
    contribution: 'I built Enigma’s 200-light sculpture to show how a neural network reads letters.',
    reflection: 'I’d turn Shuffle’s rules into a tool people can use to model their own lives.',
    studyImage: { src: '/Assets/Projects/Enigma/photos/neuron-closeup.webp', alt: 'Close-up of the lights in Enigma’s neural network sculpture' },
    intro: 'I make tools that let people change an input and see what it does. For a lecturer interview at the University of Maryland, I taught “Tangible Thinking,” an Arduino lesson connecting abstract ideas with physical interaction. At NYU, I was a graduate assistant for 100 Days of Making, Interaction as Art Medium, Applications and Physical Computing.',
    guide: 'https://www.media.mit.edu/groups/future-sketches/applicant-information/',
    nextLabel: 'What I’d make here',
    next: 'Shuffle’s rules live in its code: which slider moves which, and by how much. I’d pull them out into a small library that any motorized slider can follow. In a workshop, people would change one rule, feel what changes, then build a board about their own lives and decide what to leave unsaid.',
    projects: [
      {
        name: 'Enigma',
        image: '/Assets/mockups/projects/enigma_16x9.webp',
        description: 'Inspired by panGenerator’s The Abacus, Enigma is a light sculpture that lets visitors follow a handwritten letter through a neural network. The film shows the original installation responding.',
        to: '/enigma#cs-film',
      },
    ],
    supporting: [
      {
        name: 'Shuffle',
        image: '/Assets/mockups/projects/shuffle_16x9.webp',
        description: 'The board this library starts from: eight motorized sliders Aarya Bansal and I built.',
        to: '/shuffle#cs-film',
      },
      {
        name: 'MONIAC',
        image: '/Assets/Projects/Moniac/photos/hero-cabinet.png',
        description: 'A cabinet strategy game inspired by Bill Phillips’s 1949 hydraulic computer of the economy.',
        to: '/moniac-machine',
      },
    ],
  },
  {
    id: 'critical-matter',
    name: 'Critical Matter',
    heading: 'What an object makes people believe',
    contribution: 'I designed and fabricated five black hole models from Saee Joshi’s mathematics.',
    reflection: 'I wonder if a moving slider makes a rule feel more convincing than numbers alone.',
    studyImage: { src: '/Assets/Projects/black-hole-assets/gravitational-lensing.jpg', alt: 'Physical model of gravitational lensing from the Black Hole exhibit' },
    intro: 'A black hole model borrows the authority of physics. Shuffle has none, only our picture of a week, which leaves out every week unlike ours. Yet when a motor moves a slider for you, that opinion can start to feel like a fact.',
    guide: 'https://www.media.mit.edu/groups/critical-matter/applicant-information/',
    next: 'Two Shuffle boards would carry the same rule: on one, motors move the sliders; on the other, the change appears only as numbers. I’d ask each person whether the rule fits their own week, and compare the answers.',
    projects: [
      {
        name: 'Black Hole',
        image: '/Assets/Projects/black-hole-assets/time-trap.jpg',
        description: 'Working from Saee Joshi’s mathematics, I designed and fabricated five models of how a black hole slows time and bends light, shown at the Horological Society of New York.',
        to: '/black-hole#cs-film',
      },
    ],
    supporting: [
      {
        name: 'KeyData',
        photoAlt: 'Raised keyboard keys beside the 3D-printed data sculpture',
        image: '/Assets/Projects/Keyboard/photos/keyboard-data-hero.webp',
        description: 'A 2024 study that turned fourteen measurements of keyboards into 3D-printed objects.',
      },
      {
        name: 'Swans at Sunset',
        photoAlt: 'Paper swans mounted on the installation wall',
        image: '/Assets/Projects/swans-at-sunset/photos/wall.webp',
        description: 'Paper swans whose wings beat faster as a visitor comes closer.',
      },
    ],
  },
  {
    id: 'tangible-media',
    name: 'Tangible Media',
    heading: 'Exploring a physical model together',
    contribution: 'Aarya Bansal and I built Shuffle’s board with eight motorized sliders.',
    reflection: 'I’d watch what happens when two people disagree about which slider rule to change.',
    studyImage: { src: '/Assets/Projects/Shuffle/photos/hand-sliding.jpg', alt: 'A hand moving the Food slider on the original Shuffle board' },
    intro: 'Shuffle makes a tradeoff something you can feel, but its rule stays hidden in code. Tangible Media’s inTouch let two people feel each other through a shared object; Shuffle carries a rule two people could disagree about.',
    guide: 'https://www.media.mit.edu/groups/tangible-media/applicant-information/',
    next: 'Two strangers with different weeks would share one board and agree on one rule to change. I’d record who holds a slider, who lets go first and which rule they choose. Our board can’t feel a hand holding back; building that sensing is the engineering I want to learn.',
    projects: [
      {
        name: 'Shuffle',
        image: '/Assets/mockups/projects/shuffle_16x9.webp',
        description: 'Aarya Bansal and I designed and fabricated a board with eight motorized sliders for competing demands on a student’s time, inspired by Fragmentin’s G80. Push one slider, and motors move the others according to rules we set.',
        to: '/shuffle#cs-film',
      },
    ],
    supporting: [
      {
        name: 'Jugalbandi',
        image: '/Assets/mockups/projects/jugalbandi_16x9.webp',
        description: 'Mechanical instruments and digital MIDI play a duet with a human performer. Shown at the ITP Spring Show and Maker Faire.',
        to: '/jugalbandi',
      },
      {
        name: 'The Omakase',
        image: '/Assets/mockups/projects/the-omakase_16x9.webp',
        description: 'Two players share one arcade cabinet with custom controllers.',
        to: '/the-omakase#cs-play',
      },
    ],
  },
]

function SupportingList({ label, title, items }: { label: string, title?: string, items: MitSupportingProject[] }) {
  return (
    <aside className="mit-supporting" aria-label={label}>
      {title && <h3>{title}</h3>}
      <ul>
        {items.map(project => {
          const body = (
            <>
              <img src={project.image} alt="" loading="lazy" decoding="async" />
              <strong>{project.name}</strong>
              <span>{project.description}</span>
            </>
          )
          return (
            <li key={project.name}>
              {project.to
                ? <Link to={project.to}>{body}</Link>
                : <details className="mit-photo-study">
                    <summary className="mit-supporting__item">{body}<span>View photograph</span></summary>
                    <img src={project.image} alt={project.photoAlt ?? project.name} loading="lazy" />
                  </details>}
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default function MitPortfolioPage() {
  const { main, rememberPosition } = useMitNavigation()
  const [traceStep, setTraceStep] = useState(-1)
  const [sculptureReady, setSculptureReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const lastLayer = enigmaLayers.length - 1
  const layer = enigmaLayers[traceStep]

  useEffect(() => {
    if (!playing || !sculptureReady || traceStep >= lastLayer) return
    const timer = window.setTimeout(() => {
      setTraceStep(traceStep + 1)
      if (traceStep + 1 === lastLayer) setPlaying(false)
    }, 1700)
    return () => window.clearTimeout(timer)
  }, [playing, sculptureReady, traceStep, lastLayer])

  const handleSculptureReady = useCallback((ready: boolean) => {
    setSculptureReady(ready)
    if (!ready) setPlaying(false)
  }, [])

  function advanceTrace() {
    if (playing) {
      setPlaying(false)
      setTraceStep(lastLayer)
      return
    }
    if (traceStep >= 0 && traceStep < lastLayer) {
      setTraceStep(traceStep + 1)
      return
    }
    setTraceStep(0)
    setPlaying(sculptureReady && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }

  return (
    <>
      <Nav />
      <div className="category-page mit-portfolio" data-preserve-copy>
        <main id="main-content" className="wrap" tabIndex={-1} ref={main} onClickCapture={rememberPosition}>
          <header className="ch ch--landing ch--crypto ch--mit">
            <div className="ch-copy">
              <div className="crypto-hero-copy">
                <p className="ch-eyebrow crypto-hero-eyebrow">
                  <i className="ch-eyebrow-dot" aria-hidden="true" />
                  MIT Media Lab · Fall 2027
                </p>
                <h1 className="crypto-hero-title"><span>Ideas you can</span> <em>hold</em></h1>
                <p className="crypto-hero-description">{researchQuestion}</p>
                <Link to={groups[0].projects[0].to} className="ch-work-link mit-mobile-feature">
                  Watch Enigma <span aria-hidden="true">↗</span>
                </Link>
                <ul className="crypto-hero-tags" aria-label="Areas of work">
                  <li>Creative coding</li>
                  <li>Physical models</li>
                  <li>Teaching</li>
                </ul>
              </div>
            </div>
            <div className="mit-sculpture">
              <div className="mit-sculpture__stage">
                <ExperienceBoundary fallback={<img className="mit-hero-fallback" src={mitPortfolio.image} alt="" />}>
                  <Suspense fallback={<img className="mit-hero-fallback" src={mitPortfolio.image} alt="" />}>
                    <CategoryAsciiArtifact slug="mit" fallbackImage={mitPortfolio.image} traceStep={traceStep} onReadyChange={handleSculptureReady} />
                  </Suspense>
                </ExperienceBoundary>
              </div>
              <div className="mit-trace" id="enigma-trace">
                <button type="button" className="ch-work-link mit-trace__button" onClick={advanceTrace} aria-controls="enigma-trace-caption">
                  <span aria-hidden="true">{playing ? '↠' : '▷'}</span>
                  {playing ? 'Show result' : traceStep === lastLayer ? 'Trace A again' : layer ? 'Next layer' : 'Trace the letter A'}
                </button>
                <div className="mit-trace__caption" id="enigma-trace-caption" role="status" aria-atomic="true">
                  <span className="mit-trace__stage">
                    {layer ? `${traceStep + 1}/${enigmaLayers.length} · ${layer.name}` : 'Illustrated trace'}
                    {layer && !sculptureReady && ' · Still preview'}
                  </span>
                  <span>{layer?.description ?? 'Follow one letter through three layers of light.'}</span>
                </div>
              </div>
            </div>
            <div className="ch-hero-footer">
              <div className="mit-hero-actions">
                <Link to="#lp-work" className="ch-work-link figma-hover">
                  See {groups.length} projects <span aria-hidden="true">↓</span>
                </Link>
                <Link to="#archive" className="ch-work-link figma-hover">
                  See the archive <span aria-hidden="true">↓</span>
                </Link>
              </div>
              <nav className="ch-hero-stats mit-group-nav" aria-label="Research groups">
                {groups.map(group => (
                  <Link key={group.id} className="ch-hero-stat" to={`#${group.id}`}>
                    <span className="mit-nav-project" aria-hidden="true">{group.projects[0].name} <span>↓</span></span>
                    <span className="mit-nav-group">{group.name}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <section id="lp-work" tabIndex={-1} aria-label="Selected work">
            <p className="lp-section-label">Flagship</p>
            <ProjectCard
              slug="enigma"
              to={groups[0].projects[0].to}
              name={groups[0].projects[0].name}
              image={groups[0].projects[0].image}
              tag={groups[0].name}
              desc="A handwritten letter, traced through light"
              useProvidedImage
              featured
            />
            <p className="lp-section-label">More projects</p>
            <ul className="pcard-masonry mit-group-cards">
              {groups.slice(1).map(group => {
                const project = group.projects[0]
                return (
                  <li key={group.id}>
                    <ProjectCard
                      slug={project.to.split('#')[0].slice(1)}
                      to={project.to}
                      name={project.name}
                      image={project.image}
                      tag={group.name}
                      desc={project.description}
                      useProvidedImage
                    />
                  </li>
                )
              })}
            </ul>
          </section>
          <section className="mit-groups" aria-labelledby="mit-research-heading">
            <h2 className="lp-section-label" id="mit-research-heading">Research directions</h2>
            <p className="mit-research-note">
              I’d like someone I’ve never met to use these tools to build a board about something I never thought of.
            </p>
            <div className="mit-study-grid">
              {groups.map(group => {
                const project = group.projects[0]
                return (
                  <section className="mit-study-card" key={group.id} id={group.id} tabIndex={-1} aria-labelledby={`${group.id}-heading`}>
                    <Link className="mit-study-cover" to={project.to} aria-label={`Watch ${project.name}`}>
                      <img src={group.studyImage.src} alt={group.studyImage.alt} loading="lazy" decoding="async" />
                      <span>{project.name} <span aria-hidden="true">↗</span></span>
                    </Link>
                    <div className="mit-study-body">
                      <header className="mit-group-heading">
                        <p className="mit-kicker">{group.name}</p>
                        <h3 id={`${group.id}-heading`}>{group.heading}</h3>
                        <p>{group.contribution}</p>
                        <p className="mit-study-reflection">{group.reflection}</p>
                      </header>
                      <details className="mit-next" id={`${group.id}-study`}>
                        <summary>{group.nextLabel ?? 'Proposed study'}</summary>
                        <p>{project.description}</p>
                        <p>{group.intro}</p>
                        <p>{group.next}</p>
                        {group.id === 'future-sketches' && (
                          <Link className="mit-action" to="/about#experience">See my teaching experience <span aria-hidden="true">↗</span></Link>
                        )}
                        <a className="mit-action" href={group.guide}>{group.name} applicant information <span aria-hidden="true">↗</span></a>
                      </details>
                      {group.supporting && (
                        <SupportingList label={`Supporting work for ${group.name}`} title="Supporting work" items={group.supporting} />
                      )}
                    </div>
                  </section>
                )
              })}
            </div>
            <section id="industry" tabIndex={-1} aria-labelledby="industry-heading">
              <header className="mit-group-heading">
                <p className="mit-kicker">Industry</p>
                <h2 id="industry-heading">Designing so no one is left confused</h2>
              </header>
              <details className="mit-next" id="industry-study">
                <summary>Industry experience</summary>
                <p>As Lead Product Designer at TransFi, I designed how people buy and sell cryptocurrency. As Head of Design at Mentra Labs, I designed interfaces for AI smart glasses. There, a confused user was a failure. At the Media Lab, I want to study what people do with the questions an object leaves them.</p>
                <Link className="mit-action" to="/about#experience">
                  See my full experience <span aria-hidden="true">↗</span>
                </Link>
              </details>
            </section>
          </section>
          <MitProjectArchive />
        </main>
      </div>
      <Footer />
    </>
  )
}
