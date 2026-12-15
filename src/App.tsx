import ExperienceChatLayout from './components/workspace/ExperienceChatLayout'
import { experiencePreviewsEnabled } from './utils/experiencePreview'
import { lazy, Suspense, Component, type ReactNode } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { ProjectReturnProvider } from './components/ProjectReturnContext'
import RootLayout from './components/RootLayout'
import Nav from './components/Nav'
import PixelLoaderVisual from './components/PixelLoaderVisual'
import PointerCursorGlyph from './components/PointerCursorGlyph'
import { projectRoutes } from './data/projectRoutes'

type ErrorBoundaryProps = { children: ReactNode; resetKey: string }

class ErrorBoundaryInner extends Component<ErrorBoundaryProps, { hasError: boolean; prevKey: string }> {
  state = { hasError: false, prevKey: '' }
  static getDerivedStateFromError() { return { hasError: true } }
  static getDerivedStateFromProps(props: ErrorBoundaryProps, state: { hasError: boolean; prevKey: string }) {
    // Reset error state when route changes
    if (props.resetKey !== state.prevKey) {
      return { hasError: false, prevKey: props.resetKey }
    }
    return { prevKey: props.resetKey }
  }
  render() {
    if (this.state.hasError) {
      return (
        <>
          <Nav />
          <div className="app-error" role="alert">
            <main className="app-error__main">
              <div className="app-error__wordmark" aria-hidden="true">ERR</div>

              <section className="app-error__canvas" aria-labelledby="app-error-title">
                <span className="app-error__layer" aria-hidden="true">Frame / unavailable</span>

                <div className="app-error__selection" aria-hidden="true">
                  <i className="app-error__handle app-error__handle--tl" />
                  <i className="app-error__handle app-error__handle--tr" />
                  <i className="app-error__handle app-error__handle--br" />
                  <i className="app-error__handle app-error__handle--bl" />
                  <span>0 x 0</span>
                </div>

                <div className="app-error__cursor" aria-hidden="true">
                  <PointerCursorGlyph className="app-error__cursor-glyph" />
                  <span>parth</span>
                </div>

                <div className="app-error__copy">
                  <span className="app-error__eyebrow">That was not supposed to happen.</span>
                  <h1 id="app-error-title">This frame stopped rendering.</h1>
                  <p>Reload it, or head home. Your place is saved.</p>
                  <div className="app-error__actions">
                    <button type="button" onClick={() => window.location.reload()}>Retry frame</button>
                    <a href="/">Homepage</a>
                  </div>
                </div>

                <aside className="app-error__note" aria-hidden="true">
                  <strong>Quick repair?</strong>
                  <span>I may have pushed one pixel too far.</span>
                  <em>- p.</em>
                </aside>
              </section>

              <footer className="app-error__foot" aria-hidden="true">
                <span>Autosaved</span>
                <span>Design systems should fail gracefully, too.</span>
              </footer>
            </main>
          </div>
        </>
      )
    }
    return this.props.children
  }
}

function ErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return <ErrorBoundaryInner resetKey={pathname}>{children}</ErrorBoundaryInner>
}

// Pages
const HomePage = lazy(() => import('./pages/HomePage'))
const WorkPage = lazy(() => import('./pages/WorkPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const MitPortfolioPage = lazy(() => import('./pages/MitPortfolioPage'))
const LinksPage = lazy(() => import('./pages/LinksPage'))
const NotesPage = lazy(() => import('./pages/NotesPage'))
const WritingIndexPage = lazy(() => import('./pages/WritingPage'))
const WritingArticlePage = lazy(() => import('./pages/WritingPage').then(page => ({ default: page.WritingArticlePage })))
const AccessibilityPage = lazy(() => import('./pages/AccessibilityPage'))
const CategoryPage = lazy(() => import('./pages/CategoryPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const BookPage = lazy(() => import('./pages/BookPage'))
const GraveyardPage = lazy(() => import('./pages/GraveyardPage'))
const StudioPage = lazy(() => import('./pages/StudioPage'))
const ProcessLibraryPage = lazy(() => import('./pages/ProcessLibraryPage'))
const PlaybookPage = lazy(() => import('./pages/PlaybookPage'))
const MotionPage = lazy(() => import('./pages/MotionPage'))
const AfterHoursPage = lazy(() => import('./pages/AfterHoursPage'))
const PerplexityPage = lazy(() => import('./pages/PerplexityPage'))

// Project page components — auto-generated from registry
const projectPages = projectRoutes.map(p => ({
  slug: p.slug,
  Component: lazy(p.page),
}))

function Loading() {
  return (
    <div className="page-loader page-loader--fallback">
      <PixelLoaderVisual />
    </div>
  )
}

const ExperiencePreviewPage = experiencePreviewsEnabled ? lazy(() => import('./pages/ExperiencePreviewPage')) : null
const TypefaceWorkshopPage=lazy(()=>import('./pages/TypefaceWorkshopPage'))
const PhysicalWorldPage = lazy(() => import('./pages/PhysicalWorldPage'))
const ShuffleSimulationPage = lazy(() => import('./pages/ShuffleSimulationPage'))
const GuidelinesPage = lazy(() => import('./pages/guidelines/GuidelinesPage'))

export default function App() {
  return (
    <ErrorBoundary>
    <ProjectReturnProvider>
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<ExperienceChatLayout />} >
          {ExperiencePreviewPage && <Route path="/experience-preview/:project" element={<ExperiencePreviewPage />} />}
          <Route path="/typeface/workshop" element={<TypefaceWorkshopPage/>}/>
        </Route>
        <Route path="/after-hours" element={<AfterHoursPage />} />
        <Route path="/project-experiences" element={<PhysicalWorldPage />} />
        <Route path="/:project/prototype" element={<PhysicalWorldPage />} />
        <Route path="/physical-worlds" element={<PhysicalWorldPage />} />
        <Route path="/:project/world" element={<PhysicalWorldPage />} />
        <Route path="/shuffle/simulation" element={<ShuffleSimulationPage />} />
        <Route element={<RootLayout />}>
          <Route path="/guidelines" element={<GuidelinesPage />} />
          {ExperiencePreviewPage && <Route path="/experience-preview" element={<ExperiencePreviewPage />} />}
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/mit" element={<MitPortfolioPage />} />
          <Route path="/links" element={<LinksPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/guestbook" element={<Navigate to="/notes" replace />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />

          {/* Category landing pages */}
          <Route path="/ai" element={<CategoryPage />} />
          <Route path="/ux" element={<Navigate to="/ux-design" replace />} />
          <Route path="/ux-design" element={<CategoryPage />} />
          <Route path="/ux-research" element={<CategoryPage />} />
          <Route path="/ui" element={<Navigate to="/ux-design" replace />} />
          <Route path="/design-engineering" element={<CategoryPage />} />
          <Route path="/design-engineer" element={<CategoryPage />} />
          <Route path="/creative-tech" element={<Navigate to="/design-engineering" replace />} />
          <Route path="/installations" element={<CategoryPage />} />
          <Route path="/brand" element={<CategoryPage />} />
          <Route path="/brand-visual" element={<CategoryPage />} />
          <Route path="/visual-brand" element={<Navigate to="/brand-visual" replace />} />
          <Route path="/healthcare" element={<CategoryPage />} />
          <Route path="/fintech" element={<CategoryPage />} />
          <Route path="/design-for-good" element={<CategoryPage />} />
          <Route path="/crypto" element={<CategoryPage />} />
          <Route path="/ai-wearables" element={<CategoryPage />} />

          {/* Project pages — auto-generated from src/data/projects.ts */}
          {projectPages.map(({ slug, Component }) => (
            <Route key={slug} path={`/${slug}`} element={<Component />} />
          ))}
          <Route path="/mentra-website" element={<Navigate to="/mentra#cs-website" replace />} />

          {/* Public process projection uses only already-public portfolio material. */}
          <Route path="/process" element={<ProcessLibraryPage />} />
          <Route path="/process/:slug" element={<ProcessLibraryPage />} />
          {/* Misc pages */}
          <Route path="/playbook" element={<PlaybookPage />} />
          <Route path="/writing" element={<WritingIndexPage />} />
          <Route path="/writing/:slug" element={<WritingArticlePage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/graveyard" element={<GraveyardPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/motion/*" element={<MotionPage />} />
          <Route path="/perplexity" element={<PerplexityPage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
    </ProjectReturnProvider>
    </ErrorBoundary>
  )
}
