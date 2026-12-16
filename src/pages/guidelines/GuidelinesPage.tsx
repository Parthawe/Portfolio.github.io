import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import Nav from '../../components/Nav'
import { useThemeMode } from '../../hooks/useThemeMode'
import { articles, groups, guideHash, projectCategories, resolveGuide, type GuideGroup } from './content'
import GuideExample from './Examples'
import ComponentPreview from './ComponentPreview'
import { KickoffExample } from './Kickoff'
import { componentEntries, componentReferencePath, familySources } from './componentCatalog'
import ProjectStandard, { standardVersion } from './ProjectStandard'
import { standardPath, starterCssPath } from './standardContent'
import { libraryLinks } from './libraryLinks'
import portfolioTokenSource from '../../styles/tokens.css?raw'
import './guidelines.css'

const icons: Record<string, string> = {
  layers: 'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  palette: 'M3 18V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v13a4.5 4.5 0 0 1-9 0ZM6.5 18h2M12 8l3-3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3l-8 8m6-6h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H7.5',
  book: 'M12 21c-2-4-5-4-9-4V4c4 0 7 0 9 4 2-4 5-4 9-4v4m-9 0v13c2-4 5-4 9-4v-2m-5-3 2 2 4-4',
  layout: 'M3 4h18v16H3zM3 10h18M9 10v10',
  activity: 'M3 5h18v14H3zM3 9h18m-15 5h3l2-3 2 5 2-2h3',
  file: 'M6 3h9l4 4v14H6zM14 3v5h5m-9 4h5m-5 4h5',
  type: 'M4 7V4h16v3M12 4v16m-4 0h8',
  spacing: 'm3 9 6-6 12 12-6 6L3 9Zm5-1 3 3m0 0 2-2m-2 5 3-3m0 6 3-3',
  pen: 'm3 21 5-1 13-13-4-4L4 16l-1 5Zm12-16 4 4',
  accessibility: 'M12 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM4 8l8 2 8-2m-8 2v4m0 0-4 7m4-7 4 7',
  controls: 'M4 6h7m4 0h5M4 12h3m4 0h9M4 18h10m4 0h2M11 4v4m-4 2v4m7 2v4',
  desktop: 'M3 4h18v13H3zM12 17v4m-4 0h8',
  tablet: 'M5 3h14v18H5zM11 18h2',
  mobile: 'M7 2h10v20H7zM11 19h2',
  filter: 'M3 6h18M6 12h12m-9 6h6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  chevron: 'm9 6 6 6-6 6',
  close: 'm6 6 12 12M18 6 6 18',
}

function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
}

const featuredTopics = {
  'start-project': 'Turn a question into a brief, prototype, and evidence.',
  foundations: 'Set the rules for type, color, layout, and motion.',
  'review-release': 'Check accessibility, recovery, and release readiness.',
  components: 'Find controls, states, and examples you can reuse.',
  patterns: 'See how components work together across a task.',
  projects: 'See design decisions in real portfolio work.',
} as const

type FeaturedTopic = keyof typeof featuredTopics
const startCards: FeaturedTopic[] = ['start-project', 'foundations', 'review-release']
const exampleCards: FeaturedTopic[] = ['components', 'patterns', 'projects']

function GuideHeader({ isOverview, hash }: { isOverview: boolean; hash: string }) {
  const library = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)

  useEffect(() => {
    function closeFromOutside(event: PointerEvent) {
      const panel = library.current
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) panel.open = false
    }
    document.addEventListener('pointerdown', closeFromOutside)
    return () => document.removeEventListener('pointerdown', closeFromOutside)
  }, [])

  useEffect(() => {
    if (library.current) library.current.open = false
  }, [hash])

  return <nav className="gd-width gd-guide-header" aria-label="Design guidelines">
    {isOverview
      ? <span className="gd-guide-mark"><Icon name="book" />Design guidelines</span>
      : <a className="gd-guide-mark" href={guideHash()}><Icon name="book" />Design guidelines</a>}
    <details className="gd-library" ref={library}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return
        event.preventDefault()
        event.stopPropagation()
        event.currentTarget.open = false
        trigger.current?.focus()
      }}>
      <summary ref={trigger}>Library <Icon name="chevron" /></summary>
      <ul>
        <li><a href={guideHash('library')}>Use the design system</a></li>
        <li><a href={libraryLinks.demo}>Try components</a></li>
        <li><a href={libraryLinks.starter} download>Download library</a></li>
        <li><a href={libraryLinks.skill} download>Download Codex skill</a></li>
        <li><a href={libraryLinks.github}>View on GitHub <span aria-hidden="true">↗</span></a></li>
      </ul>
    </details>
  </nav>
}

function Contents({ topic, items, current, className }: { topic: string; items: { id: string; title: string }[]; current: string; className?: string }) {
  return <nav className={className} aria-label="On this page">
    <h2>On this page</h2>
    <ul>
      {items.map(item => <li key={item.id}><a href={guideHash(topic, item.id)} aria-current={current === item.id ? 'location' : undefined}>{item.title}</a></li>)}
    </ul>
  </nav>
}

function TopicIllustration({ topic }: { topic: GuideGroup['article'] }) {
  switch (topic.id) {
    case 'start-project':
      return <span className="gd-sketch gd-sketch-flow">
        {['Person', 'Journey', 'Prototype', 'Evidence'].map(step => <span key={step}>{step}</span>)}
      </span>
    case 'foundations':
      return <span className="gd-sketch gd-sketch-type">
        <strong>Aa</strong><span className="gd-sketch-swatches"><i /><i /><i /><i /></span>
      </span>
    case 'review-release':
      return <span className="gd-sketch gd-sketch-checklist">
        {['Keyboard', 'Contrast', 'Recovery'].map((label, index) =>
          <span key={label}><i>{index < 2 ? '✓' : ''}</i>{label}</span>
        )}
      </span>
    case 'components':
      return <span className="gd-sketch gd-sketch-controls">
        <span><b>Continue</b><b>Cancel</b></span><span>Email address</span>
      </span>
    case 'patterns':
      return <span className="gd-sketch gd-sketch-journey">
        <span><Icon name="layout" />Queue</span><Icon name="arrow" />
        <span><Icon name="file" />Review</span><Icon name="arrow" />
        <span><Icon name="activity" />History</span>
      </span>
    case 'portfolio':
      return <span className="gd-sketch gd-sketch-journey">
        <span><Icon name="layout" />Home</span>
        <span><Icon name="layers" />Work</span>
        <span><Icon name="book" />Case study</span>
      </span>
    case 'library':
      return <span className="gd-sketch gd-sketch-checklist">
        <span><Icon name="controls" />Playground</span>
        <span><Icon name="file" />Starter ZIP</span>
        <span><Icon name="book" />Codex skill</span>
      </span>
    case 'brand':
      return <span className="gd-sketch gd-sketch-brand">
        <strong>D</strong><span><b>Design for Studio</b><span className="gd-sketch-swatches"><i /><i /><i /></span></span>
      </span>
    case 'projects':
      return <span className="gd-sketch gd-sketch-project">
        <img src="/Assets/Projects/SaidOverDinner/cover-wide.webp" alt="" width="160" height="90" loading="lazy" />
        <span><b>Said Over Dinner</b><i /><i /></span>
      </span>
    default: {
      if (topic.cover) return <span className="gd-guide-cover">
        <Icon name={topic.icon || 'file'} />
        <img src={topic.cover} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true }} />
      </span>
      const labels = topic.sections.find(section => section.id === 'states')?.checks
        ?? topic.sections.filter(section => section.id !== 'resources').map(section => section.title)
      return <span className="gd-sketch gd-sketch-topic">
        <span className="gd-sketch-topic-icon"><Icon name={topic.icon || 'file'} /></span>
        <span className="gd-sketch-topic-labels">{labels.slice(0, 3).map(label => <span key={label}>{label}</span>)}</span>
      </span>
    }
  }
}

function TopicArtwork({ topic }: { topic: GuideGroup['article'] }) {
  return <span className="gd-topic-illustration" data-topic={topic.id} data-cover={topic.cover ? '' : undefined} aria-hidden="true">
    <TopicIllustration topic={topic} />
  </span>
}

function TopicCard({ topic, featured, section, nested }: {
  topic: GuideGroup['article']
  featured?: FeaturedTopic
  section?: string
  nested?: boolean
}) {
  const id = `gd-card-${featured ? 'featured-' : ''}${topic.id}`
  const Heading = nested ? 'h4' : 'h3'
  return <li>
    <a className="gd-topic-card" href={guideHash(topic.id, section)} aria-labelledby={id + '-title'} aria-describedby={id + '-summary'}>
      <TopicArtwork topic={topic} />
      <div className="gd-topic-card-body">
        <Heading id={id + '-title'}>{topic.title}</Heading>
        <span className="gd-topic-card-arrow"><Icon name="arrow" /></span>
        <p id={id + '-summary'}>{featured ? featuredTopics[featured] : topic.intro}</p>
      </div>
    </a>
  </li>
}

function LandingCards({ cards }: { cards: FeaturedTopic[] }) {
  return <ul className="gd-cards">
    {cards.map(id => <TopicCard topic={articles.get(id)!} featured={id} key={id} />)}
  </ul>
}

function readTokens(block: string) {
  return new Map(Array.from(block.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm), ([, name, value]) => [name, value.trim()]))
}

const lightTokens = readTokens(portfolioTokenSource.match(/(?:^|\n):root\s*\{([^}]+)\}/)?.[1] || '')
const darkTokens = readTokens(portfolioTokenSource.match(/(?:^|\n)\[data-theme="dark"\]\s*\{([^}]+)\}/)?.[1] || '')

function TokenValue({ value }: { value?: string }) {
  return <>
    {value && CSS.supports('color', value) && !value.startsWith('var(') && (
      <span className="gd-swatch" aria-hidden="true" style={{ backgroundColor: value }} />
    )}
    <code>{value || '—'}</code>
  </>
}

function TokenList({ tokens }: { tokens: string[] }) {
  return <table className="gd-tokens">
    <caption className="sr-only">Portfolio design tokens by appearance</caption>
    <thead><tr><th scope="col">Token</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
    <tbody>
      {tokens.map(token => {
        const light = lightTokens.get(token)
        return <tr key={token}>
          <th scope="row"><code>{token}</code></th>
          <td><TokenValue value={light} /></td>
          <td><TokenValue value={darkTokens.get(token) || light} /></td>
        </tr>
      })}
    </tbody>
  </table>
}

function ComponentIndex({ group }: { group: GuideGroup }) {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const matches = group.children.filter(child => [
    child.title, child.intro, ...(familySources[child.id] || []),
    ...child.sections.flatMap(section => [section.text || '', ...(section.checks || [])]),
  ].some(value => value.toLowerCase().includes(term)))
  const normalized = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '')
  const entryTerm = normalized(term)
  const entries = componentEntries.filter(entry =>
    [entry.name, entry.purpose, entry.path].some(value => entryTerm
      ? normalized(value).includes(entryTerm)
      : value.toLowerCase().includes(term)),
  )
  return <div className="gd-component-index">
    <label className="gd-filter">
      <Icon name="filter" />
      <input type="search" aria-label="Search component library" placeholder="Search components, states, or source files" value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    <p role="status">{matches.length ? matches.length === 1 ? '1 component family' : `${matches.length} component families` : 'No matching families.'} {entries.length ? `· ${entries.length} individual ${entries.length === 1 ? 'component' : 'components'}` : ''}</p>
    <ul className="gd-article-cards">{matches.map(child => (
      <TopicCard key={child.id} topic={child} section="preview" />
    ))}</ul>
    {entries.length > 0 && <details className="gd-component-directory" open={term ? true : undefined}>
      <summary>Browse {entries.length} individual {entries.length === 1 ? 'component' : 'components'}</summary>
      <div className="gd-topic-list"><ul>{entries.map(entry => (
        <li key={entry.id}><a href={guideHash(entry.family, entry.id)}><strong>{entry.name}</strong><Icon name="chevron" /><span>{entry.purpose}</span></a></li>
      ))}</ul></div>
    </details>}
  </div>
}

function TopicList({ group }: { group: GuideGroup }) {
  const categories = group.article.id === 'projects' ? [...new Set(projectCategories.values())] : [null]
  return categories.map(category => <div className="gd-topic-category" key={category || 'topics'}>
    {category && <h3>{category}</h3>}
    <ul className={category ? 'gd-article-cards gd-project-cards' : 'gd-article-cards'}>
      {group.children.filter(child => !category || projectCategories.get(child.id) === category).map(child => (
        <TopicCard key={child.id} topic={child} nested={Boolean(category)} />
      ))}
    </ul>
  </div>)
}

function TopicNavigation({ active, onNavigate }: { active?: string; onNavigate?: () => void }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const term = query.trim().toLowerCase()
  const matches = groups.flatMap(group => {
    const parentMatches = [group.article.title, group.article.intro].some(value => value.toLowerCase().includes(term))
    const children = parentMatches ? group.children : group.children.filter(topic =>
      [topic.title, topic.intro, projectCategories.get(topic.id)].some(value => value?.toLowerCase().includes(term)))
    return parentMatches || children.length ? [{ article: group.article, children }] : []
  })
  const count = matches.reduce((total, group) => total + 1 + group.children.length, 0)

  function submit(event: FormEvent) {
    event.preventDefault()
    if (term && count) {
      const exact = matches.flatMap(group => [group.article, ...group.children]).find(topic => topic.title.toLowerCase() === term)
      window.location.hash = guideHash((exact || matches[0].children[0] || matches[0].article).id)
      onNavigate?.()
    }
  }

  return <nav className="gd-topic-nav" aria-label="Guideline topics">
    <form role="search" className="gd-filter" onSubmit={submit}>
      <Icon name="filter" />
      <input type="search" placeholder="Filter" aria-label="Filter topics" value={query} onChange={event => setQuery(event.target.value)} />
    </form>
    <p className="sr-only" aria-live="polite">{count} topics found.</p>
    {!count && <p>No matching topics.</p>}
    <ul className="gd-nav-groups">
      {matches.map(({ article: group, children }) => {
        const open = Boolean(term) || (expanded[group.id] ?? (active === group.id || children.some(topic => topic.id === active)))
        return <li key={group.id}>
          <div className="gd-nav-parent">
            {children.length > 0 && <button type="button" aria-expanded={open} aria-label={`${open ? 'Collapse' : 'Expand'} ${group.title}`} onClick={() => setExpanded(previous => ({ ...previous, [group.id]: !open }))}><Icon name="chevron" /></button>}
            <a href={guideHash(group.id)} aria-current={active === group.id ? 'page' : undefined} onClick={onNavigate}>{group.title}</a>
          </div>
          {open && children.length > 0 && <ul>
            {children.map(topic => <li key={topic.id}>
              <a href={guideHash(topic.id)} aria-current={active === topic.id ? 'page' : undefined} onClick={onNavigate}><Icon name={topic.icon || 'file'} />{topic.title}</a>
            </li>)}
          </ul>}
        </li>
      })}
    </ul>
  </nav>
}

export default function GuidelinesPage() {
  const dark = useThemeMode()
  const [hash, setHash] = useState(() => window.location.hash)
  const [readingSection, setReadingSection] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const { article, section, component } = resolveGuide(hash)
  const group = article && groups.find(group => group.article.id === article.id)
  const guidelinesTitle = 'Design Guidelines'
  const title = [component?.name, article?.title, guidelinesTitle, 'Parth Pawar'].filter(Boolean).join(' · ')

  useEffect(() => {
    function updateHash() { setHash(window.location.hash) }
    window.addEventListener('hashchange', updateHash)
    window.addEventListener('popstate', updateHash)
    return () => {
      window.removeEventListener('hashchange', updateHash)
      window.removeEventListener('popstate', updateHash)
    }
  }, [])

  useEffect(() => {
    if (hash === '#all-topics') {
      document.getElementById('all-topics')?.scrollIntoView({ behavior: 'instant' })
      return
    }
    if (hash && !hash.startsWith('#guidelines')) return
    const targetId = component?.id || section?.id
    const target = targetId ? document.getElementById(targetId) : heading.current
    target?.focus({ preventScroll: true })
    if (section) target?.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, section, component])

  useEffect(() => {
    if (!article) return
    function updateReadingSection() {
      const threshold = (document.getElementById('nav')?.getBoundingClientRect().bottom ?? 0) + 45
      const past = article?.sections.filter(item => (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) <= threshold)
      const current = past?.[past.length - 1]?.id
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setReadingSection((atEnd && section?.id) || current || article?.sections[0]?.id || '')
    }
    updateReadingSection()
    window.addEventListener('scroll', updateReadingSection, { passive: true })
    window.addEventListener('resize', updateReadingSection)
    return () => {
      window.removeEventListener('scroll', updateReadingSection)
      window.removeEventListener('resize', updateReadingSection)
    }
  }, [article, section])

  return <>
    <Nav />
    <div className="gd" data-guide-theme={dark ? 'dark' : 'light'} data-preserve-copy>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content="Design principles, foundations, components, and project decisions from Parth Pawar’s public portfolio." />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://designwhich.works/guidelines/" />
      </Helmet>
      <GuideHeader isOverview={!article} hash={hash} />
      {!article ? <main className="gd-width gd-landing" id="main-content" tabIndex={-1}>
        <header>
          <h1 ref={heading} tabIndex={-1}>Portfolio <span>Design Guidelines</span></h1>
          <p>One design standard for starting, building, and reviewing projects.</p>
        </header>
        <section>
          <div className="gd-section-title"><h2>Start here</h2><a href="#all-topics">All topics <Icon name="arrow" /></a></div>
          <LandingCards cards={startCards} />
        </section>
        <section>
          <h2>Build and reference</h2>
          <LandingCards cards={exampleCards} />
        </section>
        <section id="all-topics">
          <h2>All topics</h2>
          <ul className="gd-all-topics">
            {groups.map(({ article }) => <TopicCard topic={article} key={article.id} />)}
          </ul>
        </section>
      </main> : <div className="gd-width gd-columns">
        <div className="gd-desktop-menu"><TopicNavigation key={article.id} active={article.id} /></div>
        <div className="gd-mobile-menu">
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Browse topics<Icon name="chevron" /></button>
          <dialog ref={dialog} className="gd-dialog" aria-labelledby="gd-dialog-title" onClick={event => {
            if (event.target === event.currentTarget) dialog.current?.close()
          }}>
            <div className="gd-dialog-content">
              <div className="gd-dialog-heading"><h2 id="gd-dialog-title">Topics</h2><button type="button" aria-label="Close topics" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
              <TopicNavigation active={article.id} onNavigate={() => dialog.current?.close()} />
            </div>
          </dialog>
        </div>
        <main className="gd-article" id="main-content" key={article.id} tabIndex={-1}>
          <header className="gd-article-header">
            <h1 ref={heading} tabIndex={-1}>{article.title}</h1>
            <p>{article.intro}</p>
            {article.id === 'components' && <ul className="gd-standard-links">
              <li><a href={guideHash('components', 'topics')}>Search the library</a></li>
              <li><a href={componentReferencePath}>Read the plain-text reference</a></li>
            </ul>}
            {article.id === 'start-project' && <ul className="gd-standard-links">
              <li>Version {standardVersion}</li>
              <li><a href={standardPath}>Read the plain-text standard</a></li>
              <li><a href={starterCssPath} download>Download web tokens</a></li>
            </ul>}
            <TopicArtwork topic={article} />
          </header>
          <Contents className="gd-inline-contents" topic={article.id} items={article.sections} current={readingSection} />
          {article.sections.map(item => <section key={item.id} id={item.id} tabIndex={-1} data-current={readingSection === item.id || undefined}>
            <h2>{item.title}</h2>
            {item.text && <p>{item.text}</p>}
            {article.id === 'start-project' && <ProjectStandard sectionId={item.id} />}
            {article.id === 'start-project' && item.id === 'practice' && <KickoffExample />}
            {group && item.id === 'topics' && (article.id === 'components' ? <ComponentIndex group={group} /> : <TopicList group={group} />)}
            {item.tokens && <TokenList tokens={item.tokens} />}
            {item.checks && <ul className="gd-checks">{item.checks.map(check => <li key={check}>{check}</li>)}</ul>}
            {item.demo && <GuideExample kind={item.demo} />}
            {item.componentExample && <ComponentPreview example={item.componentExample} />}
            {!!item.componentEntries?.length && <ul className="gd-source-entries">{item.componentEntries.map(entry => (
              <li key={entry.id} id={entry.id} tabIndex={-1} className="gd-source-entry">
                <h3>{entry.name}</h3><p>{entry.purpose}</p>
                <a href={`https://github.com/Parthawe/Portfolio.github.io/blob/main/${entry.path}`}><code>{entry.path.replace(/^src\//, '')}</code><Icon name="arrow" /></a>
              </li>
            ))}</ul>}
            {!!item.sources?.length && <ul className="gd-links gd-source-links">{item.sources.map(path => (
              <li key={path}><a href={`https://github.com/Parthawe/Portfolio.github.io/blob/main/${path}`}><code>{path.replace(/^src\//, '')}</code><Icon name="arrow" /></a></li>
            ))}</ul>}
            {item.links && <ul className="gd-links">{item.links.map(link => (
              <li key={link.to}><a href={link.to}>{link.label}<Icon name="arrow" /></a></li>
            ))}</ul>}
          </section>)}
        </main>
        <aside className="gd-on-page">
          <nav aria-label="Layouts and devices">
            <h2>Layouts and devices</h2>
            <div className="gd-devices">
              {['desktop', 'tablet', 'mobile'].map(device => <a href={guideHash('layout', device)} aria-label={device} key={device}><Icon name={device} /></a>)}
            </div>
          </nav>
          <Contents topic={article.id} items={article.sections} current={readingSection} />
        </aside>
      </div>}
    </div>
  </>
}
