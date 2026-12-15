import { lazy, Suspense } from 'react'
import CsMediaSpotlight from '../../components/case-study/CsMediaSpotlight'
import ExperienceBoundary from '../../components/ExperienceBoundary'
import { Helmet } from 'react-helmet-async'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import ProjectHeader from '../../components/case-study/ProjectHeader'
import CsExpandPreview from '../../components/case-study/CsExpandPreview'
import CsSection from '../../components/case-study/CsSection'
import CsBody from '../../components/case-study/CsBody'
import CsImage from '../../components/case-study/CsImage'
import CsCredits from '../../components/case-study/CsCredits'
import CsThanks from '../../components/case-study/CsThanks'
import BottomNav from '../../components/case-study/BottomNav'
import NextProject from '../../components/case-study/NextProject'
import { TimeDilation, GravLensing, BinaryMerger, Wormhole } from '../../components/BlackHoleInteractives'

const SpacetimeFabricScene = lazy(() => import('../../components/SpacetimeFabricScene'))

export default function BlackHolePage() {
  return (
    <>
      <Helmet>
        <title>Black Hole &middot; Parth Pawar</title>
        <meta
          name="description"
          content="Physical models exploring five black hole phenomena, time dilation, spacetime fabric, gravitational lensing, wormholes, and binary mergers. Exhibited at the Horological Society of New York."
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Black Hole · Parth Pawar" />
        <meta
          property="og:description"
          content="Physical models exploring five black hole phenomena. Exhibited at the Horological Society of New York."
        />
        <meta property="og:image" content="https://designwhich.works/Assets/images/black-hole.jpg" />
      </Helmet>

      <Nav />

      <main
        id="main-content"
        className="project-main project-main--black-hole"
        style={{ '--project-color': '#2E2E33' } as React.CSSProperties}
      >
        <ProjectHeader
          backLink="/work"
          categorySlug="installations"
          backLabel="Back to Work"
          tags={['Physical Computing', 'Fabrication', 'Science Communication']}
          title="Black Hole"
          subtitle="Five tabletop models of time, gravity and light."
          heroImage="/Assets/Projects/black-hole-assets/time-trap.jpg"
          heroAlt="Two clocks on a black platform with a central sphere and an exhibition label"
          info={[
            { label: 'Context', value: 'NYU ITP · Horological Society of New York' },
            { label: 'Role', value: 'Designer & Fabricator' },
            { label: 'Applied mathematics', value: 'Saee Joshi' },
            { label: 'Professor', value: 'Jeffrey J Feddersen' },
            { label: 'Year', value: '2025' },
          ]}
        />

        <CsMediaSpotlight
          id="cs-film"
          layout="stacked"
          label="Original film"
          title="Black Hole’s time trap"
          lede="I designed and fabricated five models from Saee Joshi’s mathematics. Watch the clock hand slow as the visitor slides the clock toward the sphere."
        >
          <video
            className="black-hole-film"
            src="/Assets/Projects/black-hole-assets/time-dilation.mp4"
            poster="/Assets/Projects/black-hole-assets/time-trap.jpg"
            controls
            preload="none"
            muted
            playsInline
            aria-label="Time dilation physical model demonstration"
          />
        </CsMediaSpotlight>

        <CsSection id="cs-challenge" title="Five models for a clock exhibition">
          <CsBody>
            <p>
              At the Horological Society of New York, I wanted visitors to compare two rates of time with
              their own hands. One clock gives a reference. The other travels along a slot toward the black
              sphere.
            </p>
            <p>
              The other models use stretched fabric, a lens, a wormhole form and three reliefs. The
              photographs show what I fabricated. I made the browser studies separately to explain each idea.
              Their settings are illustrative and do not reproduce Saee’s calculations.
            </p>
          </CsBody>
        </CsSection>

        <CsSection id="cs-time-trap" title="01 · How far apart do the clocks drift?">
          <CsImage
            src="/Assets/Projects/black-hole-assets/time-trap.jpg"
            alt="Two clock tracks on the original platform"
            caption="Original exhibit · Time Trap"
          />
          <CsBody>
            <p>
              A stationary clock closer to a black hole runs more slowly relative to a distant one. In this{' '}
              <strong>3D reconstruction</strong>, drag the right clock inward or change its distance below.
              The hands are accelerated and the speed scale is illustrative.
            </p>
          </CsBody>
          <div className="black-hole-interactive">
            <TimeDilation />
          </div>
        </CsSection>

        <CsExpandPreview
          cta="See the other four models"
          note="Fabric, gravitational lensing, wormholes and binary mergers."
          previewImage="/Assets/Projects/black-hole-assets/fabric-of-universe.jpg"
        >
          <CsSection id="cs-fabric" title="02 · A surface that gives under weight">
            <CsImage
              src="/Assets/Projects/black-hole-assets/fabric-of-universe.jpg"
              alt="A sphere resting on dark fabric stretched over a raised circular frame"
              caption="Original exhibit · Fabric of the Universe"
            />
            <CsBody>
              <p>
                I stretched fabric over a raised frame so a visitor could see the surface dip beneath a ball.
                The sheet gives a two-dimensional analogy for curvature. Its depth depends on the material and
                tension.
              </p>
              <p>
                <strong>Browser study.</strong> Move the mass across the grid or add another to compare the
                depressions. The grid shows an illustrative surface, without calculating a gravitational
                field.
              </p>
            </CsBody>
            <div className="black-hole-interactive">
              <ExperienceBoundary
                fallback={<p>The grid could not load. The photograph above shows the fabric under load.</p>}
              >
                <Suspense fallback={<p role="status">Preparing the grid…</p>}>
                  <SpacetimeFabricScene />
                </Suspense>
              </ExperienceBoundary>
            </div>
          </CsSection>

          <CsSection id="cs-lensing" title="03 · Bending light">
            <CsImage
              src="/Assets/Projects/black-hole-assets/gravitational-lensing.jpg"
              alt="Paired exhibit with a clear lens on the left and a wormhole model on the right"
              caption="Original exhibits · Gravity’s Grip on Light and Shortcut Through Space"
            />
            <CsBody>
              <p>
                I placed a clear lens in front of the exhibit text. The lens bends light by refraction. In
                space, gravity changes the path light follows from a distant source.
              </p>
              <p>
                <strong>Browser study.</strong> This simplified point lens maps a generated galaxy onto the
                sky. When the lens and the galaxy line up, the galaxy’s image forms an{' '}
                <a
                  className="cs-text-link"
                  href="https://www.esa.int/ESA_Multimedia/Images/2025/02/Einstein_ring_explained"
                >
                  Einstein ring
                </a>
                . Move the lens off center to separate the images.
              </p>
            </CsBody>
            <div className="black-hole-interactive">
              <GravLensing />
            </div>
          </CsSection>

          <CsSection id="cs-wormhole" title="04 · A hypothetical shortcut">
            <CsImage
              src="/Assets/Projects/black-hole-assets/gravitational-lensing.jpg"
              alt="The folded form of the wormhole model on the right"
              caption="Original exhibit · Shortcut Through Space"
            />
            <CsBody>
              <p>
                In the folded model, two surfaces meet at a narrow neck. Could a passage through spacetime
                connect two distant regions? A wormhole is a hypothetical connection. The folded form lets you
                compare the short route through the neck with the longer route around the bend. The browser
                study opens up the fold to show both sides of the neck.
              </p>
            </CsBody>
            <div className="black-hole-interactive">
              <Wormhole />
            </div>
          </CsSection>

          <CsSection id="cs-mergers" title="05 · A merger in three reliefs">
            <CsImage
              src="/Assets/Projects/black-hole-assets/binary-mergers.jpg"
              alt="Black relief panels labeled Inspiral, Merger and Ringdown"
              caption="Original exhibit · When Giants Collide"
            />
            <CsBody>
              <p>
                I split the event across three surfaces so visitors could compare its stages side by side. The
                spiral gives way to a single center as two black holes merge.
              </p>
              <p>
                <strong>Browser study.</strong> Select a stage to inspect the ridges under angled light. The
                patterns illustrate the{' '}
                <a className="cs-text-link" href="https://ligo.org/science-summaries/GW150914/">
                  three stages described by LIGO
                </a>
                . Their shape and timing are schematic.
              </p>
            </CsBody>
            <div className="black-hole-interactive">
              <BinaryMerger />
            </div>
          </CsSection>

          <CsSection id="cs-exhibition" title="Horological Society of New York">
            <CsBody>
              <p>
                The five models were exhibited at the{' '}
                <a className="cs-text-link" href="https://hs-ny.org/">
                  Horological Society of New York
                </a>
                . The clocks gave the exhibition its starting point. Each subsequent model used a different
                physical comparison to explain what changes near a black hole.
              </p>
            </CsBody>
          </CsSection>

          <CsCredits
            credits={[
              { role: 'Design & Fabrication', name: 'Parth Pawar' },
              { role: 'Applied Mathematics', name: 'Saee Joshi' },
              { role: 'Professor', name: 'Jeffrey J Feddersen' },
            ]}
          />

          <CsThanks />
        </CsExpandPreview>

        <BottomNav
          sections={[
            { id: 'cs-film', label: 'Film' },
            { id: 'cs-challenge', label: 'Overview' },
            { id: 'cs-time-trap', label: 'Time Dilation' },
            { id: 'cs-fabric', label: 'Fabric' },
            { id: 'cs-lensing', label: 'Lensing' },
            { id: 'cs-wormhole', label: 'Wormhole' },
            { id: 'cs-mergers', label: 'Mergers' },
            { id: 'cs-exhibition', label: 'Exhibition' },
          ]}
        />
      </main>

      <NextProject slug="making-of-time" title="Making of Time" image="/Assets/images/making-of-time.jpg" />
      <Footer />
    </>
  )
}
