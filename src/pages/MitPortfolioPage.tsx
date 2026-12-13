import { Link } from 'react-router-dom'
import mitPortfolio from '../data/mitPortfolio.json'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import '../styles/mit-portfolio.css'

const groups = [
  {
    id: 'future-sketches',
    name: 'Future Sketches',
    heading: 'Tools for learning by making',
    index: 'Enigma, creative tools, and teaching',
    intro: 'I’m interested in creative tools that let people see what a rule does, then change it to make something of their own. At NYU ITP, I was a graduate assistant for Physical Computing, Interaction as Art Medium, and 100 Days of Making.',
    guide: 'https://www.media.mit.edu/groups/future-sketches/applicant-information/',
    next: 'I’d build a short workshop around one editable drawing rule. Participants would use it to make two distinct sketches, then try to recreate one without the instructions. Where they get stuck would tell me what the tool or lesson needs to explain.',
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
    next: 'I’d compare two versions of the installation: one with a clean platform and one with salt left by earlier visitors. I’d ask what people think the salt is and watch whether it changes how they pace their own telling.',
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
    id: 'tangible-media',
    name: 'Tangible Media',
    heading: 'Exploring a physical model together',
    index: 'Shuffle and shared interaction',
    intro: 'Shuffle makes a tradeoff something you can feel. I want to see what happens when two people can change the same model and compare how they understand it.',
    guide: 'https://www.media.mit.edu/groups/tangible-media/applicant-information/',
    next: 'I’d give pairs the same scheduling task twice: once with fixed rules and once with one rule they can change together. I’d look for moments when moving a slider prompts one person to explain a tradeoff or reconsider the other person’s priorities.',
    projects: [
      {
        name: 'Shuffle',
        image: '/Assets/mockups/projects/shuffle_16x9.webp',
        alt: 'The original Shuffle board with labeled motorized faders',
        description: 'I created Shuffle with Aarya Bansal at NYU ITP. The board has eight motorized sliders for competing demands on a student’s time. Move one and the others respond according to the model’s rules.',
        to: '/shuffle#cs-film',
        action: 'Watch the physical board in use',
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
            <p>I build tools and physical interfaces that make the rules of a system easier to see and question. These projects explore how people learn a rule, how a material changes their experience, and what two people can work out together.</p>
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
