import { Link } from 'react-router-dom'
import mitPortfolio from '../data/mitPortfolio.json'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import { useThemeMode } from '../hooks/useThemeMode'
import './guidelines/guidelines.css'
import '../styles/mit-portfolio.css'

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
  index: string
  intro: string
  guide: string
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
    index: 'Enigma, MONIAC, and teaching',
    intro: 'I make tools that let people change an input and see what it does. For a lecturer interview at the University of Maryland, I taught “Tangible Thinking,” an Arduino lesson connecting abstract ideas with physical interaction. At NYU ITP, I was a graduate assistant for Physical Computing, Interaction as Art Medium, and 100 Days of Making.',
    guide: 'https://www.media.mit.edu/groups/future-sketches/applicant-information/',
    next: 'I’d run a workshop where Shuffle’s rules belong to the person building. Participants change one rule, feel what changes, then build a board about their own life and decide what to leave unsaid. It works when someone I’ve never met builds a board about something I never thought of.',
    projects: [
      {
        name: 'Enigma',
        image: mitPortfolio.image,
        alt: mitPortfolio.imageAlt,
        description: 'I built a 200-light sculpture so visitors could follow a handwritten letter through a neural network. The film shows the original installation responding.',
        to: '/enigma#cs-film',
        action: 'Watch the original installation',
      },
    ],
    supporting: [
      {
        name: 'MONIAC',
        image: '/Assets/Projects/Moniac/photos/hero-cabinet.png',
        description: 'Play a 1949 hydraulic computer of the economy as a game of cause and effect.',
        to: '/moniac-machine',
      },
      {
        name: 'After Hours',
        image: '/Assets/preview-covers/after-hours.jpg',
        description: 'Explore a generative floor of illustrated workshops.',
        to: '/after-hours',
      },
      {
        name: 'Butler’s Slice',
        image: '/Assets/Projects/Typeface/photos/hero-title.jpg',
        description: 'Drag Bézier points to reshape a glyph from my typeface.',
        to: '/typeface#tf-editor',
      },
    ],
  },
  {
    id: 'critical-matter',
    name: 'Critical Matter',
    heading: 'Giving an abstract idea a body',
    index: 'Black Hole and KeyData',
    intro: 'Every physical model decides what to show and what to leave out. Leaving something unexplained is never neutral: to one person it is an invitation, to another a closed door.',
    guide: 'https://www.media.mit.edu/groups/critical-matter/applicant-information/',
    next: 'I’d build two Shuffle boards, one with its rule printed beside it and one that says nothing. When the motors push back under your hand, an opinion can start to feel like a fact. I’d study what that physical cost leads a person to believe, and who walks away from the silent board.',
    projects: [
      {
        name: 'Black Hole',
        image: '/Assets/Projects/black-hole-assets/time-trap.jpg',
        alt: 'The Black Hole’s Time Trap: two clocks on a curved black base around a central sphere, beside its exhibit label',
        description: 'Working from Saee Joshi’s mathematics, I designed and fabricated five models of how a black hole slows time and bends light. They were exhibited at the Horological Society of New York.',
        to: '/black-hole#cs-film',
        action: 'Watch the time dilation model',
      },
    ],
    supporting: [
      {
        name: 'KeyData',
        image: '/Assets/Projects/Keyboard/photos/keyboard-data-hero.webp',
        description: 'My NYU thesis turned fourteen measurements of keyboards into 3D-printed objects.',
      },
    ],
  },
  {
    id: 'tangible-media',
    name: 'Tangible Media',
    heading: 'Exploring a physical model together',
    index: 'Shuffle and shared interaction',
    intro: 'Shuffle makes a tradeoff something you can feel. I want to see what happens when two people with different weeks share one board.',
    guide: 'https://www.media.mit.edu/groups/tangible-media/applicant-information/',
    next: 'I’d build a shared Shuffle for two strangers. Each feels the other’s pushes on the sliders, and together they agree on one rule to change. Who gives way, and why?',
    projects: [
      {
        name: 'Shuffle',
        image: '/Assets/mockups/projects/shuffle_16x9.webp',
        alt: 'The original Shuffle board with labeled motorized faders',
        description: 'Aarya Bansal and I designed and fabricated a board with eight motorized sliders for competing demands on a student’s time. Moving one slider changes the others according to rules we set.',
        to: '/shuffle#cs-film',
        action: 'Watch the physical board in use',
      },
    ],
  },
]

const moreWork: MitSupportingProject[] = [
  {
    name: 'Jugalbandi',
    image: '/Assets/mockups/projects/jugalbandi_16x9.webp',
    description: 'A neural network instrument that plays a duet with human musicians.',
    to: '/jugalbandi',
  },
  {
    name: 'The Omakase',
    image: '/Assets/mockups/projects/the-omakase_16x9.webp',
    description: 'A two-player sushi arcade cabinet with custom controllers.',
    to: '/the-omakase',
  },
  {
    name: 'Swans at Sunset',
    image: '/Assets/Projects/swans-at-sunset/photos/wall.webp',
    description: 'Paper swans whose wings beat faster as a visitor comes closer.',
  },
]

function SupportingList({ label, title, items }: { label: string, title?: string, items: MitSupportingProject[] }) {
  return (
    <aside className="gd-topic-list mit-supporting" aria-label={label}>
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
  const dark = useThemeMode()

  return (
    <>
      <Nav />
      <div className="gd mit-portfolio" data-guide-theme={dark ? 'dark' : 'light'} data-preserve-copy>
        <main id="main-content" className="gd-width gd-landing" tabIndex={-1}>
          <header className="mit-intro">
            <p className="mit-kicker">Parth Pawar · Fall 2027</p>
            <h1>{mitPortfolio.label}</h1>
            <p>I give abstract ideas a body someone can hold: time slowing near a black hole, a neural network guessing a letter, the hours in a student’s week. These projects trace that idea through installations, creative tools, and teaching.</p>
            <div className="mit-question">
              <p className="mit-kicker">Research question</p>
              <p>{researchQuestion}</p>
            </div>
          </header>
          <nav className="mit-group-nav" aria-label="Research groups">
            <ul className="gd-all-topics">
              {groups.map(group => (
                <li key={group.id}>
                  <Link to={`#${group.id}`}>
                    <strong>{group.name}</strong>
                    <span>{group.index}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="gd-article mit-groups">
            {groups.map(group => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
                <header className="mit-group-heading">
                  <p className="mit-kicker">{group.name}</p>
                  <h2 id={`${group.id}-heading`}>{group.heading}</h2>
                  <p>{group.intro}</p>
                </header>
                <ul className="mit-projects">
                  {group.projects.map(project => (
                    <li key={project.name}>
                      <div className="gd-card-art mit-project-art">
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
                <div className="gd-example mit-next">
                  <h3>Proposed study</h3>
                  <p>{group.next}</p>
                  <a className="mit-action" href={group.guide}>{group.name} applicant information <span aria-hidden="true">↗</span></a>
                </div>
              </section>
            ))}
            <section id="more-work" aria-labelledby="more-work-heading">
              <header className="mit-group-heading">
                <p className="mit-kicker">Also at NYU ITP</p>
                <h2 id="more-work-heading">Instruments, games, and light</h2>
              </header>
              <SupportingList label="More work from NYU ITP" items={moreWork} />
            </section>
            <section id="industry" aria-labelledby="industry-heading">
              <header className="mit-group-heading">
                <p className="mit-kicker">Industry</p>
                <h2 id="industry-heading">Designing so no one is left confused</h2>
                <p>As Lead Product Designer at TransFi, I designed how people buy and sell cryptocurrency. As Head of Design at Mentra Labs, I designed interfaces for AI smart glasses. There, a confused user was a failure. At the Media Lab, I want to study what people do with the questions an object leaves them.</p>
              </header>
              <Link className="mit-action" to="/about#experience">
                See my full experience <span aria-hidden="true">↗</span>
              </Link>
            </section>
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}
