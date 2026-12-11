import { useState } from 'react'
import { guideHash } from './content'
import { projectGuides } from './projectGuides'

const stages = ['Person', 'Journey', 'Prototype', 'Evidence']
const studies = [
  { slug: 'mentra', title: 'Mentra', prompt: 'What belongs on the glasses, and what needs the phone?' },
  { slug: 'raahi-project', title: 'Raahi', prompt: 'What does a rider need to see before choosing a parking space?' },
  { slug: 'executivelens', title: 'ExecutiveLens', prompt: 'What does a reviewer need before trusting an AI-generated follow-up?' },
] as const

export function KickoffArtwork() {
  return <span className="gd-card-art gd-kickoff-art" aria-hidden="true">
    <span className="gd-kickoff-steps">
      {stages.map((stage, i) => <span key={stage}><span>{stage}</span>{i < stages.length - 1 && <span className="gd-kickoff-arrow">{i === 1 ? '↙' : '→'}</span>}</span>)}
    </span>
  </span>
}

export function KickoffExample() {
  const [index, setIndex] = useState(0)
  const study = studies[index]
  const guide = projectGuides[study.slug]
  return <div className="gd-kickoff-example">
    <div className="gd-example-actions" role="group" aria-label="Choose a project to practice with">
      {studies.map((item, i) => <button key={item.slug} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{item.title}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <dl>
        <div><dt>Question</dt><dd>{study.prompt}</dd></div>
        <div><dt>Design decision</dt><dd>{guide.decision}</dd></div>
        <div><dt>What to test</dt><dd>{guide.review}</dd></div>
      </dl>
      <a href={guideHash(`project-${study.slug}`, 'public-evidence')}>Inspect the {study.title} case evidence</a>
    </div>
  </div>
}
