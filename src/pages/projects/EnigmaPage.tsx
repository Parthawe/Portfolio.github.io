import DeferredObjectStudy from '../../components/case-study/DeferredObjectStudy'
import ExternalVideo from '../../components/ExternalVideo'
import { Helmet } from 'react-helmet-async'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import ProjectHeader from '../../components/case-study/ProjectHeader'
import CsExpandPreview from '../../components/case-study/CsExpandPreview'
import CsMediaSpotlight from '../../components/case-study/CsMediaSpotlight'
import CsSection from '../../components/case-study/CsSection'
import CsBody from '../../components/case-study/CsBody'
import CsScreenExplorer from '../../components/case-study/CsScreenExplorer'
import CsScreenStrip from '../../components/case-study/CsScreenStrip'
import '../../components/case-study/service-decisions.css'
import CsThanks from '../../components/case-study/CsThanks'
import BottomNav from '../../components/case-study/BottomNav'
import NextProject from '../../components/case-study/NextProject'

export default function EnigmaPage() {
  return (
    <>
      <Helmet>
        <title>Enigma &middot; Parth Pawar</title>
        <meta
          name="description"
          content="A 200-neuron light sculpture that makes a letter-recognition neural network visible through physical LEDs."
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Enigma &middot; Parth Pawar" />
        <meta
          property="og:description"
          content="A physical light sculpture that makes neural-network activity visible."
        />
        <meta property="og:image" content="https://designwhich.works/Assets/images/enigma.jpg" />
      </Helmet>

      <Nav />

      <main
        id="main-content"
        className="project-main project-main--enigma"
        style={{ '--project-color': '#3A3A40' } as React.CSSProperties}
      >
        <ProjectHeader
          backLink="/work"
          categorySlug="creative-tech"
          backLabel="Back to Work"
          tags={['Creative Technology', 'AI', 'Installation']}
          title="Enigma"
          subtitle="A handwritten letter travels through 200 lights."
          heroImage="/Assets/Projects/Enigma/photos/person-viewing.webp"
          heroAlt="A visitor facing the illuminated network above a tablet showing A"
          info={[
            { label: 'Year', value: '2023' },
            { label: 'Role', value: 'Sculpture design, fabrication and interaction' },
          ]}
        />

        <CsMediaSpotlight
          layout="stacked"
          id="cs-film"
          label="Original film"
          title="Enigma in action"
          lede="I built this sculpture to show how a network reads handwriting. Watch the visitor draw an F, then follow the lights up to the alphabet."
        >
          <ExternalVideo
            src="https://player.vimeo.com/video/895893649?h=d78737dcdb&badge=0&autopause=0&player_id=0&app_id=58479"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            title="Enigma"
            poster="/Assets/Projects/Enigma/photos/full-sculpture-wide.webp"
          />
        </CsMediaSpotlight>

        <div className="wrap installation-sequence" id="cs-overview">
          {[
            [
              'tablet-input.jpg',
              'A visitor writing on the tablet',
              '01   Handwriting',
              'A laptop reduced the drawing to a 28 × 28 image.',
            ],
            [
              'neuron-closeup.webp',
              'Translucent globes and crossing wires',
              '02   Activation',
              'An Arduino Mega drove the LEDs. Brighter lights showed stronger responses.',
            ],
            [
              'alphabet-layer.webp',
              'The A light glowing in the alphabet row',
              '03   Prediction',
              'The final light marked the letter the network predicted.',
            ],
          ].map(([file, alt, title, caption]) => (
            <figure key={file}>
              <img
                data-project-preview
                src={`/Assets/Projects/Enigma/photos/${file}`}
                alt={alt}
                loading="lazy"
              />
              <figcaption>
                <strong>{title}</strong>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <CsSection id="cs-interactive" title="Trace a letter through the sculpture">
          <CsBody>
            <p>
              Draw on the tablet or type a letter. Use the layer views to see how the pattern changes as the
              lights come on.
            </p>
            <p>
              <strong>Browser reconstruction.</strong> I approximated the layout and wiring from photographs.
              The original trained weights are unavailable. In the sculpture view, the lights mix nearby
              signals and you choose the output letter. The separate diagram can suggest a label using
              template matching. The film shows the original prediction.
            </p>
          </CsBody>
          <div className="project-content-block--roomy">
            <DeferredObjectStudy project="enigma" />
          </div>
        </CsSection>

        <CsExpandPreview
          cta="Explore the installation"
          previewImage="/Assets/Projects/Enigma/photos/wire-detail.webp"
          note="Installation photographs, electronics and the 2023 ITP Winter Show."
        >
          <CsSection id="cs-source" title="The installation up close">
            <CsScreenExplorer
              format="landscape"
              label="Choose original Enigma evidence"
              screens={[
                {
                  title: 'Draw at the tablet',
                  label: 'Original interaction',
                  src: '/Assets/Projects/Enigma/photos/tablet-input.jpg',
                  alt: 'Original visitor drawing on the tablet beneath the installation',
                  caption:
                    'The tablet invites one alphabet letter; the physical lights provide the response.',
                  decision: {
                    question: 'Where should an interaction begin?',
                    choice: 'Put a single-letter drawing surface beside the sculpture.',
                    evidence:
                      'The original prompt reads “Please draw one Alphabet.” The browser uses the same physical starting point.',
                  },
                },
                {
                  title: 'Follow the layers',
                  label: 'Original sculpture',
                  src: '/Assets/Projects/Enigma/photos/full-sculpture-wide.webp',
                  alt: 'Original Enigma sculpture showing light layers, wires and alphabet output',
                  caption: 'The light arrangement can be compared directly with the browser model.',
                  decision: {
                    question: 'How can an invisible network become inspectable?',
                    choice: 'Give its layers physical lights and expose their connections.',
                    evidence:
                      'Follow the rows and crossing wires toward the labelled alphabet. The project documents 200 lights.',
                    limit:
                      'Photographs establish arrangement; they do not supply the original weights or a recognition benchmark.',
                  },
                },
                {
                  title: 'Read the selected letter',
                  label: 'Alphabet output',
                  src: '/Assets/Projects/Enigma/photos/alphabet-layer.webp',
                  alt: 'Original Enigma alphabet-labelled output lights',
                  caption:
                    'The original model’s prediction and the browser’s chosen label have different sources.',
                  decision: {
                    question: 'What does the final light mean?',
                    choice: 'Make the alphabet readable at the output layer.',
                    evidence:
                      'In the original installation it represents the model’s prediction. In the browser drawing mode, it represents the label you choose.',
                    limit:
                      'Browser drawing drives the front input lights and illustrative intermediate layers. It does not automatically recognize the letter.',
                  },
                },
              ]}
            />
            <details className="service-source-details">
              <summary>Inspect the remaining installation photographs</summary>
              <CsScreenStrip
                label="Original Enigma installation details"
                screens={[
                  ['person-viewing.webp', 'Visitor and sculpture'],
                  ['full-sculpture-c.webp', 'Letter C in the original installation'],
                  ['wire-detail.webp', 'Connections'],
                  ['neuron-closeup.webp', 'Light construction'],
                ].map(([file, label]) => ({
                  src: `/Assets/Projects/Enigma/photos/${file}`,
                  label,
                  alt: `Original Enigma: ${label}`,
                }))}
              />
            </details>
          </CsSection>

          <CsSection id="cs-concept" title="From digits to letters">
            <CsBody>
              <p>
                <a
                  href="https://pangenerator.com/projects/the-abacus/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-text-link"
                >
                  The Abacus by panGenerator
                </a>{' '}
                made digit recognition visible. I wanted to do the same for the alphabet. With 26 possible
                answers, the last layer needed to be readable from the tablet.
              </p>
              <p>
                I stepped the frames up and back, with the alphabet in three rows above the other lights. From
                the front you can read the answer. From the side you can see the distance between layers and
                the wires crossing it.
              </p>
            </CsBody>
          </CsSection>

          <CsSection id="cs-technology" title="From model to light">
            <CsBody>
              <p>
                The original feedforward network trained on EMNIST letters. I also worked with a team on a
                project dataset. I designed the sculpture and the interaction that carried the response from
                the laptop to the lights.
              </p>
              <p>
                The browser takes a shortcut. It samples each stroke on an 8 × 8 grid and blends those values
                across two intermediate layers. Change one stroke and the pattern changes, clearing the output
                until you label the drawing again.
              </p>
            </CsBody>
          </CsSection>

          <CsSection id="cs-exhibition" title="ITP Winter Show 2023">
            <CsBody>
              <p>
                Enigma was exhibited at NYU’s ITP Winter Show. The footage documents individual predictions.
                The archive contains no measured accuracy or latency results.
              </p>
            </CsBody>
          </CsSection>

          {/* Thanks */}
          <CsThanks />
        </CsExpandPreview>

        <BottomNav
          sections={[
            { id: 'cs-film', label: 'Film' },
            { id: 'cs-interactive', label: 'Interactive' },
            { id: 'cs-source', label: 'Original evidence' },
            { id: 'cs-concept', label: 'Concept' },
            { id: 'cs-technology', label: 'Technology' },
            { id: 'cs-exhibition', label: 'Exhibition' },
          ]}
        />
      </main>

      <NextProject slug="shuffle" title="Shuffle" image="/Assets/mockups/projects/shuffle_16x9.webp" />
      <Footer />
    </>
  )
}
