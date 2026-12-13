import { Link } from 'react-router-dom'
import mitPortfolio from '../data/mitPortfolio.json'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import { lazy, Suspense } from 'react'
import ProjectCard from '../components/ProjectCard'
import '../styles/landing.css'
import '../styles/ai-hero.css'
import '../styles/crypto.css'
import '../styles/mit-portfolio.css'

const CategoryAsciiArtifact = lazy(() => import('../components/CategoryAsciiArtifact'))

type MitProject = {
  name: string
  image: string
  alt: string
  description: string
  to: string
  action: string
}

type MitSupportingProject = {
  name: string
  image: string
  description: string
  /** Omit when the project has no public page yet; the entry then renders without a link. */
  to?: string
}

type MitGroup = {
  id: string
  name: string
  heading: string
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
    intro: 'I make tools that let people change an input and see what it does. For a lecturer interview at the University of Maryland, I taught “Tangible Thinking,” an Arduino lesson connecting abstract ideas with physical interaction. At NYU, I was a graduate assistant for 100 Days of Making, Interaction as Art Medium, Applications and Physical Computing.',
    guide: 'https://www.media.mit.edu/groups/future-sketches/applicant-information/',
    nextLabel: 'What I’d make here',
    next: 'Shuffle’s rules live in its code: which slider moves which, and by how much. I’d pull them out into a small library that any motorized slider can follow. In a workshop, people would change one rule, feel what changes, then build a board about their own lives and decide what to leave unsaid. It works when someone I’ve never met builds a board about something I never thought of.',
    projects: [
      {
        name: 'Enigma',
        image: mitPortfolio.image,
        alt: mitPortfolio.imageAlt,
        description: 'Inspired by panGenerator’s The Abacus, Enigma is a light sculpture that lets visitors follow a handwritten letter through a neural network. The film shows the original installation responding.',
        to: '/enigma#cs-film',
        action: 'Watch the original installation',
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
    intro: 'A black hole model borrows the authority of physics. Shuffle has none, only our picture of a week, which leaves out every week unlike ours. Yet when a motor moves a slider for you, that opinion can start to feel like a fact.',
    guide: 'https://www.media.mit.edu/groups/critical-matter/applicant-information/',
    next: 'Two Shuffle boards would carry the same rule: on one, motors move the sliders; on the other, the change appears only as numbers. I’d ask each person whether the rule fits their own week, and compare the answers.',
    projects: [
      {
        name: 'Black Hole',
        image: '/Assets/Projects/black-hole-assets/time-trap.jpg',
        alt: 'The Black Hole’s Time Trap: two clocks on a curved black base around a central sphere, beside its exhibit label',
        description: 'Working from Saee Joshi’s mathematics, I designed and fabricated five models of how a black hole slows time and bends light, shown at the Horological Society of New York.',
        to: '/black-hole#cs-film',
        action: 'Watch the time dilation model',
      },
    ],
    supporting: [
      {
        name: 'KeyData',
        image: '/Assets/Projects/Keyboard/photos/keyboard-data-hero.webp',
        description: 'A 2024 study that turned fourteen measurements of keyboards into 3D-printed objects.',
      },
      {
        name: 'Swans at Sunset',
        image: '/Assets/Projects/swans-at-sunset/photos/wall.webp',
        description: 'Paper swans whose wings beat faster as a visitor comes closer.',
      },
    ],
  },
  {
    id: 'tangible-media',
    name: 'Tangible Media',
    heading: 'Exploring a physical model together',
    intro: 'Shuffle makes a tradeoff something you can feel, but its rule stays hidden in code. Tangible Media’s inTouch let two people feel each other through a shared object; Shuffle carries a rule two people could disagree about.',
    guide: 'https://www.media.mit.edu/groups/tangible-media/applicant-information/',
    next: 'Two strangers with different weeks would share one board and agree on one rule to change. I’d record who holds a slider, who lets go first and which rule they choose. Our board can’t feel a hand holding back; building that sensing is the engineering I want to learn.',
    projects: [
      {
        name: 'Shuffle',
        image: '/Assets/mockups/projects/shuffle_16x9.webp',
        alt: 'The original Shuffle board with labeled motorized faders',
        description: 'Aarya Bansal and I designed and fabricated a board with eight motorized sliders for competing demands on a student’s time, inspired by Fragmentin’s G80. Push one slider, and motors move the others according to rules we set.',
        to: '/shuffle#cs-film',
        action: 'Watch the physical board in use',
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
        to: '/the-omakase',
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
                : <div className="mit-supporting__item">{body}</div>}
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default function MitPortfolioPage() {
  return (
    <>
      <Nav />
      <div className="category-page mit-portfolio" data-preserve-copy>
        <main id="main-content" className="wrap" tabIndex={-1}>
          <header className="ch ch--landing ch--crypto ch--mit">
            <div className="ch-copy">
              <div className="crypto-hero-copy">
                <p className="ch-eyebrow crypto-hero-eyebrow">
                  <i className="ch-eyebrow-dot" aria-hidden="true" />
                  Parth Pawar · Fall 2027
                </p>
                <h1 className="crypto-hero-title"><span>Selected work for</span> <em>MIT Media Lab</em></h1>
                <p className="crypto-hero-description">{researchQuestion}</p>
              </div>
            </div>
            <div className="ch-3d ch-3d--side">
              <Suspense fallback={<img className="mit-hero-fallback" src={mitPortfolio.image} alt="" />}>
                <CategoryAsciiArtifact slug="installations" fallbackImage={mitPortfolio.image} />
              </Suspense>
            </div>
            <div className="ch-hero-footer">
              <Link to="#lp-work" className="ch-work-link figma-hover">
                See the work <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </header>
          <nav id="lp-work" tabIndex={-1} aria-label="Research groups">
            <p className="lp-section-label">Selected work</p>
            <ul className="mit-group-cards">
              {groups.map(group => (
                <li key={group.id}>
                  <ProjectCard
                    slug={group.id}
                    to={`#${group.id}`}
                    name={group.projects[0].name}
                    image={group.projects[0].image}
                    tag={group.name}
                    coverShape="wide"
                    useProvidedImage
                  />
                </li>
              ))}
            </ul>
          </nav>
          <div className="mit-groups">
            {groups.map(group => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
                <header className="mit-group-heading">
                  <p className="mit-kicker">{group.name}</p>
                  <h2 id={`${group.id}-heading`}>{group.heading}</h2>
                </header>
                <ul className="mit-projects">
                  {group.projects.map(project => (
                    <li key={project.name}>
                      <div className="mit-project-art">
                        <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                      </div>
                      <div>
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <Link className="mit-action" to={project.to}>{project.action} <span aria-hidden="true">↗</span></Link>
                      </div>
                    </li>
                  ))}
                </ul>
                {group.supporting && (
                  <SupportingList label={`Supporting work for ${group.name}`} title="Supporting work" items={group.supporting} />
                )}
                {group.id === 'future-sketches' && (
                  <Link className="mit-action" to="/about#experience">
                    See my teaching experience <span aria-hidden="true">↗</span>
                  </Link>
                )}
                <details className="mit-next">
                  <summary>{group.nextLabel ?? 'Proposed study'}</summary>
                  <p>{group.intro}</p>
                  <p>{group.next}</p>
                  <a className="mit-action" href={group.guide}>{group.name} applicant information <span aria-hidden="true">↗</span></a>
                </details>
              </section>
            ))}
            <section id="industry" aria-labelledby="industry-heading">
              <header className="mit-group-heading">
                <p className="mit-kicker">Industry</p>
                <h2 id="industry-heading">Designing so no one is left confused</h2>
              </header>
              <details className="mit-next">
                <summary>Industry experience</summary>
                <p>As Lead Product Designer at TransFi, I designed how people buy and sell cryptocurrency. As Head of Design at Mentra Labs, I designed interfaces for AI smart glasses. There, a confused user was a failure. At the Media Lab, I want to study what people do with the questions an object leaves them.</p>
                <Link className="mit-action" to="/about#experience">
                  See my full experience <span aria-hidden="true">↗</span>
                </Link>
              </details>
            </section>
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}
