import CsScreenExplorer from '../../components/case-study/CsScreenExplorer'
import '../../components/case-study/service-decisions.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import ProjectHeader from '../../components/case-study/ProjectHeader'
import ProjectQuickSummary from '../../components/case-study/ProjectQuickSummary'
import CsExpandPreview from '../../components/case-study/CsExpandPreview'
import CsImage from '../../components/case-study/CsImage'
import CsThanks from '../../components/case-study/CsThanks'
import BottomNav from '../../components/case-study/BottomNav'
import NextProject from '../../components/case-study/NextProject'
import GlasslyDemo from '../../components/GlasslyDemo'
import { scrollEvidenceViewport } from '../../components/case-study/evidenceKeyboard'
import '../../styles/glassly-case-study.css'

const base = '/Assets/Projects/Glassly'
const sections = [
  { id: 'cs-summary', label: 'Overview' },
  { id: 'glassly-product', label: 'Product story' },
  { id: 'glassly-hardware', label: 'Website' },
  { id: 'glassly-demo', label: 'Demo and setup' },
  { id: 'glassly-brand', label: 'Brand system' },
  { id: 'glassly-interaction', label: 'Interaction rules' },
  { id: 'glassly-delivery', label: 'Delivery' },
]

export default function GlasslyPage() {
  const [viewMode, setViewMode] = useState<'summary' | 'full'>('full')
  return <>
    <Helmet>
      <title>Glassly · Parth Pawar</title>
      <meta name="description" content="Glassly website design connecting phone-first miniapps, a home-screen widget, compatible glasses and the developer path, with the selected homepage and earlier design artifacts." />
      <link rel="canonical" href="https://designwhich.works/glassly" />
      <meta property="og:title" content="Glassly · Parth Pawar" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://designwhich.works/Assets/Projects/Glassly/homepage-hero.webp" />
      <meta property="og:image:width" content="2328" />
      <meta property="og:image:height" content="1356" />
    </Helmet>
    <Nav />
    <main id="main-content" className="project-main project-main--glassly" style={{'--project-color':'#004DFC'} as React.CSSProperties}>
      <ProjectHeader backLink="/work" backLabel="Back to work" categorySlug="ai-wearables"
        tags={['Product website','Brand system','Design engineering']}
        title="Glassly" subtitle="Making a wearable miniapp platform understandable before someone puts on the glasses."
        info={[{label:'Role',value:'Product story, brand system and website'},{label:'Context',value:'Web, phone and glasses demonstration'},{label:'Year',value:'2026'}]}
        heroExperience="visual" heroFraming="image" visualHeroImage={`${base}/homepage-hero.webp`} visualHeroAlt="Selected Glassly homepage with an outlined glasses hero, Download the app and Explore the demo actions, and partner hardware names"
        heroCaption="Opening of the selected Glassly homepage. The full capture is available in the case study."
        visualSummary="Miniapps on your phone. Useful information in view on your glasses."
        liveUrl="https://glassly.ai" liveLabel="Glassly website" showHeaderSummary={false} />
      <ProjectQuickSummary slug="glassly" title="Project overview" viewMode={viewMode} onViewModeChange={setViewMode} variant="open" proofLimit={0} />
      <div className="wrap glassly-case-actions glassly-review-actions">
        <Link className="glass-action" to="/glassly/onboarding">Try the setup flow ↗</Link>
        <a className="glass-action" href={`${base}/homepage-supplied.webp`} target="_blank" rel="noopener noreferrer">Open the full homepage ↗</a>
      </div>
      <CsExpandPreview expanded={viewMode==='full'} onExpand={()=>setViewMode('full')} cta="Read the full case study" previewImage={`${base}/homepage-hero.webp`} sectionIds={sections.map(section=>section.id)}>
        <section id="glassly-product" className="glassly-case-section"><div className="wrap">
          <h2>Start with the phone, then explain the glasses</h2>
          <div className="glassly-case-intro"><p>Glassly runs miniapps on your phone and connects them to compatible glasses. I put the phone experience first so visitors could understand the app before choosing hardware.</p><p>The website follows that path through the Store, a home-screen widget, supported devices and the developer SDK.</p></div>
          <details className="service-source-details">
            <summary>Inspect the full Glassly homepage</summary>
            <p className="glassly-case-note">Scroll through the complete capture. Use the arrow keys or Page Down when the image viewport is focused.</p>
            <div className="glassly-homepage-capture" tabIndex={0} aria-label="Full selected Glassly homepage, scroll to inspect" onKeyDown={scrollEvidenceViewport}>
              <CsImage src={`${base}/homepage-supplied.webp`} alt="Full selected Glassly homepage from the smart-glasses hero through miniapp Store, Android widget, ecosystem, hardware catalog, SDK quickstart, community, FAQ and footer" />
            </div>
            <div className="glassly-case-actions"><a className="glass-action" href={`${base}/homepage-supplied.webp`} target="_blank" rel="noopener noreferrer">Open the complete capture ↗</a></div>
          </details>
        </div></section>
        <section id="glassly-hardware" className="glassly-case-section"><div className="wrap">
          <h2>Explore the website</h2>
          <p className="glassly-case-intro">Choose a section to see the design. Open any image for a closer look.</p>
          <div className="glassly-homepage-explorer">
          <CsScreenExplorer format="landscape" label="Inspect sections of the selected Glassly homepage" screens={[
            {title:'Miniapp Store',label:'Browse, install and use',src:`${base}/homepage-store.webp`,alt:'Selected Glassly homepage Store section with an iPhone miniapp preview and Browse, Install and Use steps',caption:'Browse, install and use miniapps on a phone. The Store preview is illustrative.'},
            {title:'Home-screen widget',label:'Keep miniapps in reach',src:`${base}/homepage-widget.webp`,alt:'Selected Glassly homepage Android widget showing glasses connection, battery and running miniapps beside Open, Widget, Pin and Launch steps',caption:'Keep the glasses connection and running miniapps within reach. Widget behavior is shown in the capture.'},
            {title:'Ecosystem',label:'App and connected hardware',src:`${base}/homepage-ecosystem.webp`,alt:'Selected Glassly ecosystem section connecting miniapps, the Glassly App and glasses and accessories',caption:'Miniapps run in the Glassly App; connected glasses display their output.'},
            {title:'Hardware',label:'Devices and manufacturers',src:`${base}/homepage-hardware.webp`,alt:'Selected Glassly hardware catalog with Even Realities, Mentra, RayNeo, MemoMind and Nimo names and separate hardware category tabs',caption:'Device names stay beside their manufacturers. Availability and compatibility reflect the capture.'},
            {title:'Developer SDK',label:'Quickstart and example',src:`${base}/homepage-developer.webp`,alt:'Selected Glassly developer section with Start building, Quickstart, Install CLI, Publish and Update controls beside a miniapp code example',caption:'A quickstart and code example give developers a way in. SDK commands have not been tested here.'},
          ]} />
          </div>
        </div></section>
        <section id="glassly-demo" className="glassly-case-section"><div className="wrap">
          <h2>Show the phone and glasses together</h2>
          <p className="glassly-case-intro">Switch scenes to see the phone and glasses change together in the earlier website demo.</p>
          <GlasslyDemo />
          <p className="glassly-case-note">For the first-use experience, try phone-only setup or recover from a simulated pairing failure.</p>
          <div className="glassly-case-actions"><Link className="glass-action" to="/glassly/onboarding#pairing-recovery">Try the pairing recovery ↗</Link></div>
        </div></section>
        <section id="glassly-brand" className="glassly-case-section"><div className="wrap">
          <h2>The brand behind the website</h2>
          <p className="glassly-case-intro">Cobalt actions, light typography and clear hardware credits connect the website to the earlier brand guide. The guide below records those original rules.</p>
          <CsImage src={`${base}/brand-13.webp`} aspectRatio="16 / 9" alt="Original Glassly imagery rules: natural proportions, separate sample captions and Even Realities hardware attribution" />
          <details id="glassly-interaction" className="service-source-details">
            <summary>Inspect the visual and interaction guidelines</summary>
            <CsScreenExplorer format="landscape" label="Choose an original Glassly guideline" screens={[
              {title:'Palette',label:'Brand guide · 8',src:`${base}/brand-8.webp`,alt:'Original Glassly color palette',caption:'Cobalt actions, pale-blue product surfaces and midnight demonstration background.'},
              {title:'Typography',label:'Brand guide · 10',src:`${base}/brand-10.webp`,alt:'Original Helvetica Neue typography rules',caption:'Light headings and regular body text, with size and spacing establishing hierarchy.'},
              {title:'Layout',label:'Brand guide · 15',src:`${base}/brand-15.webp`,alt:'Original desktop and mobile Glassly layout guidelines',caption:'Original desktop and mobile reading order.'},
              {title:'Effects',label:'Brand guide · 17',src:`${base}/brand-17.webp`,alt:'Original Glassly grain and frosted-detail guidelines',caption:'Frosted details are confined to captions and controls.'},
              {title:'Motion',label:'Brand guide · 18',src:`${base}/brand-18.webp`,alt:'Original Glassly entrance, control feedback and reduced-motion guidelines',caption:'A single product entrance, brief feedback and reduced-motion behavior.'},
              {title:'Naming',label:'Brand guide · 20',src:`${base}/brand-20.webp`,alt:'Original Glassly voice and product naming guidelines',caption:'Consistent names for the App, Miniapp SDK and Miniapp Store.'},
            ]} />
          </details>
        </div></section>
        <section id="glassly-delivery" className="glassly-case-section"><div className="wrap">
          <h2>What I delivered</h2>
          <p className="glassly-case-intro">Website design, an illustrative phone-and-glasses demo, a brand guide and a setup prototype. The next step is to test whether people can find the right download and continue when pairing fails. Adoption, conversion and live hardware behavior have not been measured here.</p>
          <div className="glassly-case-actions"><a className="glass-action" href={`${base}/brand-guidelines.pdf`} target="_blank" rel="noopener noreferrer">Read the original brand guidelines ↗</a><a className="glass-action" href="https://glassly.ai" target="_blank" rel="noopener noreferrer">Glassly website ↗</a></div>
          <p className="cs-caption">The complete capture is the visual reference for this case study. The external website may show a different revision.</p>
        </div></section>
        <CsThanks contactCta />
      </CsExpandPreview>
      <BottomNav sections={viewMode==='full'?sections:[sections[0]]} modeAction={{label:viewMode==='full'?'Quick overview':'Full case study',onClick:()=>setViewMode(viewMode==='full'?'summary':'full')}} />
    </main>
    <NextProject slug="mentra" title="Mentra" image="/Assets/mockups/projects/mentra_16x9.webp" />
    <Footer />
  </>
}
