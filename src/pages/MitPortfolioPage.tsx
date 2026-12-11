import { Link } from 'react-router-dom'
import mitPortfolio from '../data/mitPortfolio.json'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import '../styles/mit-portfolio.css'

const performancePath = '/Assets/films/jugalbandi.mp4'

const groups = [
  {
    id: 'future-sketches',
    name: 'Future Sketches',
    heading: 'Tools for learning by making',
    index: 'Enigma, creative tools, and teaching',
    intro: 'I make tools that let people change an input and see what it does. At NYU ITP, I was a graduate assistant for Physical Computing, Interaction as Art Medium, and 100 Days of Making.',
    guide: 'https://www.media.mit.edu/groups/future-sketches/applicant-information/',
    next: 'I’d build a workshop where participants change one rule in a drawing tool, show what it changes, then recreate the result on their own.',
    projects: [
      {
        name: 'Enigma',
        featured: true,
        image: mitPortfolio.image,
        alt: mitPortfolio.imageAlt,
        description: 'I built a 200-light sculpture so visitors could follow a handwritten letter through a neural network. The film shows the original installation responding.',
        to: '/enigma#cs-film',
        action: 'Watch the original installation',
      },
      {
        name: 'Shuffle',
        image: '/Assets/mockups/projects/shuffle_16x9.webp',
        alt: 'The original Shuffle board with labeled motorized faders',
        description: 'I designed and fabricated a game about balancing student life. Push one motorized fader and the others move.',
        to: '/shuffle#cs-film',
        action: 'Watch the physical board in use',
      },
    ],
    supporting: [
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
    heading: 'Making a shared story tangible',
    index: 'Why the Sea is Salt',
    intro: 'I use light, sound, and material to make processes people can sense. In Why the Sea is Salt, people encounter the traces left by others who came before them.',
    guide: 'https://www.media.mit.edu/groups/critical-matter/applicant-information/',
    next: 'In a tabletop follow-up to Enigma, I’d show the same letter classifier on a screen and a physical light panel. I’d ask visitors what they saw when the model hesitated between two letters and how they interpreted that hesitation.',
    projects: [
      {
        name: 'Why the Sea is Salt',
        image: '/Assets/Projects/sea-of-salt/photos/overview.webp',
        alt: 'The original salt mill and story slider on a black platform',
        description: 'I co-created this installation with Audrey Oh. I fabricated the mill and mapped the story slider to the speed of a servo motor. Each telling leaves a little more salt on the platform. We informally observed some visitors move the slider slowly as they watched and listened to the mill. Several asked if they could take salt home.',
        to: '/sea-of-salt#cs-system',
        action: 'See how the slider drives the mill',
      },
    ],
  },
  {
    id: 'opera-of-the-future',
    name: 'Opera of the Future',
    heading: 'Making room for a musical answer',
    index: 'Jugalbandi performance and instruments',
    intro: 'Jugalbandi grew out of the call and response of a Hindustani duet. I wanted to hear how a machine might answer a musician.',
    guide: 'https://www.media.mit.edu/groups/opera-of-the-future/applicant-information/',
    next: 'I’d give two performers control over when the same acoustic mechanisms can reply. I’d listen for how that timing affects when they leave space, overlap, or pass a phrase back.',
    film: true,
    projects: [
      {
        name: 'Inside Jugalbandi',
        image: '/Assets/Projects/Jugalbandi/Photos/538A3938_nsquare_23.webp',
        alt: 'Hexa-18 controller showing its top and sensor faces',
        description: 'I designed and fabricated Hexa-18 and the robotic flute, harp, and rainsticks. In the performance, the player’s flute phrase on Hexa-18 gets an answer from the robotic flute. The harp and rainsticks answer other voices.',
        to: '/jugalbandi#cs-instrument',
        action: 'Follow the gesture into the mechanism',
      },
    ],
  },
]

export default function MitPortfolioPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mit-portfolio">
        <div className="wrap">
          <header className="mit-intro">
            <p className="mono-label">Parth Pawar · Fall 2027</p>
            <h1>{mitPortfolio.label}</h1>
            <p>I build tools and physical interfaces that let people see, hear, and change how a system responds. These projects trace that idea through creative coding, installations, and musical instruments.</p>
            <nav className="mit-group-nav" aria-label="Research groups">
              {groups.map(group => (
                <Link key={group.id} to={`#${group.id}`}>
                  <span className="mit-group-nav__name">{group.name} <span aria-hidden="true">↓</span></span>
                  <span>{group.index}</span>
                </Link>
              ))}
            </nav>
          </header>
          {groups.map(group => (
            <section className="mit-group" key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
              <header className="mit-group-heading">
                <p className="mono-label">{group.name}</p>
                <h2 id={`${group.id}-heading`}>{group.heading}</h2>
                <p>{group.intro}</p>
              </header>
              {group.film && (
                <figure className="mit-performance">
                  <video controls playsInline preload="none" poster="/Assets/mockups/projects/jugalbandi_16x9.webp" aria-label="Jugalbandi original performance">
                    <source src={performancePath} type="video/mp4" />
                    <track kind="captions" src="/Assets/captions/jugalbandi.en.vtt" srcLang="en" label="English (automatic captions)" />
                  </video>
                  <figcaption>
                    <span>Jugalbandi · Original performance · Music begins at 0:20</span>
                    <div className="mit-performance__links">
                      <a href={`${performancePath}#t=20`}>Open at 0:20</a>
                      <a href={performancePath}>Open the full recording</a>
                    </div>
                  </figcaption>
                </figure>
              )}
              <ol className="mit-projects" aria-label={`Selected work for ${group.name}`}>
                {group.projects.map(project => (
                  <li key={project.name} className={'featured' in project && project.featured ? 'mit-project--featured' : undefined}>
                    <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      <Link className="mit-project-link" to={project.to}>{project.action} <span aria-hidden="true">↗</span></Link>
                    </div>
                  </li>
                ))}
              </ol>
              {group.supporting && (
                <aside className="mit-supporting" aria-label="Supporting experiments">
                  <h3>Supporting experiments</h3>
                  <ul>
                    {group.supporting.map(project => (
                      <li key={project.name}>
                        <Link to={project.to}>
                          <img src={project.image} alt="" loading="lazy" decoding="async" />
                          <span>
                            <strong>{project.name} <span aria-hidden="true">↗</span></strong>
                            <span>{project.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
              {group.id === 'future-sketches' && (
                <Link className="mit-project-link mit-teaching-link" to="/about#experience">
                  See my teaching experience <span aria-hidden="true">↗</span>
                </Link>
              )}
              <div className="mit-next">
                <h3>Proposed study</h3>
                <p>{group.next}</p>
                <a href={group.guide}>{group.name} applicant information <span aria-hidden="true">↗</span></a>
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
