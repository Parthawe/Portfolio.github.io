import { Link, useParams } from 'react-router-dom'
import Nav from '../components/Nav'
import { AnalyticsPreferences } from '../components/PortfolioAnalytics'
import writing from '../data/writingPosts.json'
import { writingBodies, type WritingBlock } from '../data/writingBodies'
import NotFoundPage from './NotFoundPage'
import '../styles/writing.css'

function WritingFooter() {
  return (
    <footer className="wrap writing-site-footer">
      <Link to="/">Parth Pawar</Link>
      <AnalyticsPreferences />
    </footer>
  )
}

function InlineCopy({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      return href.startsWith('/')
        ? <Link key={index} to={href}>{label}</Link>
        : <a key={index} href={href}>{label}</a>
    }
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>
    return part
  })
}

function ArticleBlock({ block }: { block: WritingBlock }) {
  switch (block.type) {
    case 'heading':
      return <h2>{block.text}</h2>
    case 'paragraph':
      return <p><InlineCopy text={block.text} /></p>
    case 'list':
      return <ul>{block.items.map(item => <li key={item}><InlineCopy text={item} /></li>)}</ul>
    case 'figure':
      return (
        <figure>
          <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" />
          <figcaption>{block.caption}</figcaption>
        </figure>
      )
  }
}

export function WritingArticlePage() {
  const { slug } = useParams()
  const index = writing.posts.findIndex(post => post.slug === slug)
  const post = writing.posts[index]
  if (!post) return <NotFoundPage />

  const next = writing.posts[index + 1]

  return (
    <>
      <Nav />
      <main id="main-content" className="wrap writing-page writing-post" data-preserve-copy>
        <Link className="writing-back" to="/writing"><span aria-hidden="true">←</span> All writing</Link>
        <article>
          <header className="writing-post-heading">
            <p className="writing-meta">{post.subject}</p>
            <h1>{post.title}</h1>
            <p className="writing-deck">{post.description}</p>
            <p className="writing-byline">Parth Pawar <span aria-hidden="true">·</span> {post.minutes} min read</p>
          </header>
          <div className="writing-post-body">
            {writingBodies[post.slug].map((block, i) => <ArticleBlock key={i} block={block} />)}
          </div>
          <footer className="writing-post-footer">
            <nav aria-label="Related case studies">
              <h2 className="writing-meta">{post.projects.length > 1 ? 'Case studies' : 'Case study'}</h2>
              <ul>
                {post.projects.map(project => (
                  <li key={project.slug}>
                    <Link to={`/${project.slug}`}>{project.title} <span aria-hidden="true">↗</span></Link>
                  </li>
                ))}
              </ul>
            </nav>
            {next && (
              <Link className="writing-next" to={`/writing/${next.slug}`}>
                <span className="writing-meta">Next essay</span>
                <span>{next.title} <span aria-hidden="true">→</span></span>
              </Link>
            )}
          </footer>
        </article>
      </main>
      <WritingFooter />
    </>
  )
}

export default function WritingIndexPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="wrap writing-page writing-index" data-preserve-copy>
        <header className="writing-index-heading">
          <h1>{writing.title}</h1>
          <p>{writing.description}</p>
        </header>
        <ul className="writing-list">
          {writing.posts.map(post => (
            <li key={post.slug}>
              <Link className="writing-entry" to={`/writing/${post.slug}`}>
                <span className="writing-entry-meta">
                  <span>{post.subject}</span>
                  <span>{post.minutes} min read</span>
                </span>
                <div className="writing-entry-copy">
                  <h2>{post.title}</h2>
                  <p>{post.description}</p>
                </div>
                <img src={post.cover.src} alt="" width={post.cover.width} height={post.cover.height} loading="lazy" decoding="async" />
                <span className="writing-entry-arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <WritingFooter />
    </>
  )
}
