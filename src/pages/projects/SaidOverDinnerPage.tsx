import { Helmet } from 'react-helmet-async'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import ProjectHeader from '../../components/case-study/ProjectHeader'
import CsSection from '../../components/case-study/CsSection'
import CsBody from '../../components/case-study/CsBody'
import CsImage from '../../components/case-study/CsImage'
import CsSteps from '../../components/case-study/CsSteps'
import CsExpandPreview from '../../components/case-study/CsExpandPreview'
import CsCredits from '../../components/case-study/CsCredits'
import CsThanks from '../../components/case-study/CsThanks'
import BottomNav from '../../components/case-study/BottomNav'
import NextProject from '../../components/case-study/NextProject'
import { SITE_URL } from '../../config/site'

const projectSite = 'https://saidoverdinner.com'
const media = '/Assets/Projects/SaidOverDinner'
const description = 'A two-person touchscreen installation for the MoMA × Anthropic Creative Sprint, where meal memories become one illustrated dish.'

export default function SaidOverDinnerPage() {
  return (
    <>
      <Helmet>
        <title>Said Over Dinner · Parth Pawar</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Said Over Dinner · Parth Pawar" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${SITE_URL}${media}/cover-wide.webp`} />
      </Helmet>

      <Nav />

      <main id="main-content" className="project-main">
        <ProjectHeader
          backLink="/work"
          backLabel="Back to Work"
          heroFraming="image"
          title="Said Over Dinner"
          subtitle="Two people trade meal memories across a touchscreen table and turn them into one illustrated dish."
          tags={['Installation', 'Interaction design', 'Creative AI']}
          liveUrl={`${projectSite}/`}
          liveLabel="Visit live site"
          info={[
            { label: 'Role', value: 'Co-creator' },
            { label: 'Team', value: 'Parth Pawar and Alfonssette' },
            { label: 'Timeline', value: 'December 2026' },
          ]}
        />

        <CsSection id="cs-replay" label="The experience" title="Watch a sample encounter">
          <CsBody>
            <p>Two people sit across a screen laid flat between them. Each reads from their side of the table. The sample plays through a prepared conversation and uses neither a microphone nor saved participant data.</p>
            <a className="glass-action" href={`${projectSite}/replay`} target="_blank" rel="noopener noreferrer">Open the replay ↗</a>
          </CsBody>
          <CsImage
            src={`${media}/meal-turn.webp`}
            alt="The warm and cool place settings face opposite ends of the screen. The blue plate glows and a Marathi caption appears beside the warm plate."
            aspectRatio="16 / 9"
            caption="A meal-memory turn in the replay. One plate glows while the other seat receives a translated caption."
          />
        </CsSection>

        <CsExpandPreview previewImage={`${media}/shared-plate.webp`}>
          <CsSection id="cs-table" label="Interaction design" title="A table that makes room for both people">
            <CsBody>
              <p>The Creative Sprint brief was Create Connections. We started with food because a meal gives someone a person, place, or detail to talk about. Each seat gets its own color, orientation, and stack of illustrated notes. A glow signals whose turn it is, and both people swipe before the table moves to the next question.</p>
            </CsBody>
            <CsSteps steps={[
              { num: 1, title: 'Start with today', desc: 'Tell the other person what you ate today and where you were.' },
              { num: 2, title: 'Tell a meal memory', desc: 'Describe a meal that brings someone to mind.' },
              { num: 3, title: 'Share some good news', desc: 'Recall something good that happened recently while the dish is prepared.' },
              { num: 4, title: 'Reflect back a detail', desc: 'Say what stayed with you from the other person’s story and why.' },
              { num: 5, title: 'Name the dish together', desc: 'Use the two keyboards to give the finished plate a name.' },
            ]} />
            <CsBody>
              <p>Alfonssette’s moodboard guided the gouache, colored-pencil, and marker treatment. The place settings were generated with AI from public-domain references. The warm and cool seats swap napkin colors, so each includes a piece of the other’s palette. <a href={`${projectSite}/about`} target="_blank" rel="noopener noreferrer">Explore the table artwork</a>.</p>
            </CsBody>
          </CsSection>

          <CsSection id="cs-plate" label="Shared outcome" title="Two memories, one plate">
            <CsBody>
              <p>Claude uses a library of 17 painted food forms to compose the dish while keeping each person’s foods identifiable. In the sample, crisp fish in coconut-tomato sauce shares a plate with vegetable Maggi. The finished table pairs the dish with works from MoMA’s collection.</p>
              <p>Each person can choose English, Marathi, or Spanish for captions at their seat. The pair decides whether to keep the plate. If both agree, a QR code lets them take the dish image and name with them.</p>
            </CsBody>
            <CsImage
              src={`${media}/shared-plate.webp`}
              alt="A painted dish combining noodles and crisp fish appears between the two place settings and their on-screen keyboards."
              aspectRatio="16 / 9"
              caption="The two keyboards face their respective seats so both people can contribute to the dish’s name."
            />
            <CsImage
              src={`${media}/finished-table.webp`}
              alt="The finished Pe’je Maggi plate sits at the center. Each seat has ingredient labels, framed MoMA works, and a choice to keep the plate."
              aspectRatio="16 / 9"
              caption="The named plate at the end of the sample encounter, with MoMA collection pairings and a save choice at each seat."
            />
          </CsSection>

          <CsSection id="cs-credits" label="Credits" title="Who made Said Over Dinner">
            <CsCredits credits={[
              { role: 'Co-creators', name: 'Alfonssette and Parth Pawar' },
              { role: 'Visual direction and moodboard', name: 'Alfonssette' },
              { role: 'Creative Sprint', name: 'MoMA × Anthropic' },
            ]} />
            <CsBody>
              <p>We built the table in December 2026 in response to Create Connections. The illustrated table pieces were generated with AI using public-domain visual references. Claude composes the shared dish from painted food forms.</p>
              <h3>MoMA works shown in the replay</h3>
              <ul>
                <li>Carolina Caycedo, <a href="https://www.moma.org/collection/works/439218"><cite>Spiral for Shared Dreams, from the series Cosmoatarrayas</cite></a> (2022)</li>
                <li>Unidentified Japanese manufacturer, Kappabashi, Tokyo, <a href="https://www.moma.org/collection/works/139349"><cite>Plastic Food “Soba Noodles”</cite></a> (c. 1975)</li>
                <li>Louise Bourgeois, <a href="https://www.moma.org/collection/works/65051"><cite>Overseas Letter</cite></a> (1943–1945)</li>
              </ul>
              <p><a href={`${projectSite}/credits`} target="_blank" rel="noopener noreferrer">Full project credits, typefaces, and public-domain references</a>.</p>
              <a className="glass-action" href={`${projectSite}/table-mode`} target="_blank" rel="noopener noreferrer">Sit at the table ↗</a>
            </CsBody>
          </CsSection>

          <CsThanks />
        </CsExpandPreview>

        <BottomNav sections={[
          { id: 'cs-replay', label: 'Replay' },
          { id: 'cs-table', label: 'The table' },
          { id: 'cs-plate', label: 'Shared plate' },
          { id: 'cs-credits', label: 'Credits' },
        ]} />
      </main>

      <NextProject slug="jugalbandi" title="Jugalbandi" image="/Assets/mockups/projects/jugalbandi_16x9.webp" />
      <Footer showArcadeIntro={false} />
    </>
  )
}
