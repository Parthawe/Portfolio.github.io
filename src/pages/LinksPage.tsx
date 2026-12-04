import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, SITE_URL } from '../config/site'
import '../styles/links-page.css'

const shareUrl = `${SITE_URL}/links`

// This is the public link list. Add, remove, or reorder entries here.
const projectLinks = [
  { title: 'Said Over Dinner', detail: 'Two food memories become one illustrated dish.', href: 'https://saidoverdinner.com/', label: 'Installation' },
  { title: 'BreakGen', detail: 'A custom keyboard, from browser to circuit board.', href: 'https://itp.nyu.edu/thesis/archive/2025/11788-parth-pawar/', label: 'Hardware', image: '/Assets/mockups/projects/breakgen_4x5.webp' },
  { title: 'Jugalbandi', detail: 'Play a robotic flute, harp, and rainsticks.', href: '/jugalbandi', label: 'Sound', image: '/Assets/mockups/projects/jugalbandi_16x9.webp' },
  { title: 'F1 Seat Explorer', detail: 'See the view before you choose a seat.', href: 'https://f1tickets.online/?season=2026&race=las-vegas&screen=seats', label: 'Experiment' },
]

const contactLinks = [
  { title: 'Email', href: `mailto:${CONTACT_EMAIL}` },
  { title: 'LinkedIn', href: 'https://www.linkedin.com/in/parth-pawar-1501/' },
  { title: 'Instagram', href: 'https://www.instagram.com/designwhich.works/' },
]

function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {external ? <path d="M6 18 18 6M8 6h10v10" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  )
}

export default function LinksPage() {
  const [copy, setCopy] = useState<'ready' | 'copied' | 'manual'>('ready')

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopy('copied')
    } catch {
      setCopy('manual')
    }
  }

  return (
    <main className="links-page" id="main-content">
      <header className="links-page__bar">
        <Link to="/">Design Which Works</Link>
        <span aria-hidden="true">Link index / 01</span>
      </header>

      <section className="links-page__intro" aria-labelledby="links-page-title">
        <div className="links-page__identity">
          <h1 id="links-page-title">Parth Pawar</h1>
          <p>Product designer and creative technologist. I make interfaces, instruments, and things you can play with.</p>
        </div>
        <figure className="links-page__portrait">
          <img src="/Assets/character/me/1.webp" width="112" height="112" alt="" decoding="async" />
        </figure>
      </section>

      <nav className="links-page__contacts" aria-label="Connect with Parth">
        {contactLinks.map(({ title, href }) => <a key={href} href={href}>{title}<Arrow external /></a>)}
        <button type="button" onClick={copyLink}>Copy page link</button>
      </nav>
      <p className="links-page__status" role="status">{copy === 'copied' ? 'Page link copied.' : copy === 'manual' ? 'Copy the address below.' : ''}</p>
      {copy === 'manual' && <input className="links-page__copy-field" aria-label="Page address" value={shareUrl} readOnly onFocus={event => event.currentTarget.select()} />}

      <section className="links-page__section" aria-labelledby="links-work">
        <h2 id="links-work">Portfolio</h2>
        <Link className="links-page__featured" to="/work">
          <span><strong>Selected work</strong><small>Product design, creative technology, and installations.</small></span>
          <Arrow />
        </Link>
      </section>

      <section className="links-page__section" aria-labelledby="links-projects">
        <h2 id="links-projects">Project links</h2>
        <ul className="links-page__projects">
          {projectLinks.map(({ title, detail, href, label, image }, index) => {
            const row = <>
              <span className="links-page__thumbnail" aria-hidden="true">
                {image ? <img src={image} width="64" height="52" alt="" loading="lazy" decoding="async" /> : <span>{String(index + 1).padStart(2, '0')}</span>}
              </span>
              <span className="links-page__row-copy">
                <span className="links-page__category">{label}</span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
              <Arrow external={!href.startsWith('/')} />
            </>
            return <li key={href}>{href.startsWith('/') ? <Link className="links-page__row" to={href}>{row}</Link> : <a className="links-page__row" href={href}>{row}</a>}</li>
          })}
        </ul>
      </section>

      <footer className="links-page__foot">
        <Link to="/about">More about me <Arrow /></Link>
        <span>New York / designwhich.works</span>
      </footer>
    </main>
  )
}
