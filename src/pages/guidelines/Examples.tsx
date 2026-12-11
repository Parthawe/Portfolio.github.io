import { useState } from 'react'
import { guideHash } from './content'

const examples = {
  mentra: {
    label: 'Compare the handoff',
    choices: [
      { label: 'Glasses', title: 'Walking directions', detail: 'Turn right in 30 m', explanation: 'The glance shows the action that matters while walking.' },
      { label: 'Phone', title: 'Walking directions', detail: 'Current step · Turn right in 30 m', explanation: 'The companion preserves the current step and provides room to inspect the route.' },
    ],
  },
  raahi: {
    label: 'Choose a location',
    choices: [
      { label: 'Library entrance', title: 'Library entrance', detail: '12 m to your destination · Accessible space', explanation: 'Keep the selected location and the reason it suits this trip visible together.' },
      { label: 'North lot', title: 'North lot', detail: '95 m to your destination · Standard space', explanation: 'The detail changes with the selection while the comparison stays in place.' },
    ],
  },
  jugalbandi: {
    label: 'Try a gesture',
    choices: [
      { label: 'Gentle strike', title: 'Gentle strike', detail: 'Input received · Soft response', explanation: 'Show that a small gesture registered and explain its effect even with sound off.', frequency: 220 },
      { label: 'Firm strike', title: 'Firm strike', detail: 'Input received · Strong response', explanation: 'Make intensity legible in the result as well as in the sound.', frequency: 330 },
    ],
  },
} as const

async function playTone(frequency: number) {
  if (!window.AudioContext) return
  const context = new AudioContext()
  try {
    await context.resume()
    const note = context.createOscillator()
    const level = context.createGain()
    note.frequency.value = frequency
    const now = context.currentTime
    level.gain.setValueAtTime(0.09, now)
    level.gain.exponentialRampToValueAtTime(0.001, now + 0.35)
    note.connect(level).connect(context.destination)
    note.onended = () => { void context.close() }
    note.start(now)
    note.stop(now + 0.35)
  } catch {
    void context.close()
  }
}

export default function GuideExample({ kind }: { kind: keyof typeof examples | 'evidence' }) {
  const [selection, setSelection] = useState(0)

  if (kind === 'evidence') {
    return <figure className="gd-example">
      <figcaption>Example claim</figcaption>
      <p>ExecutiveLens connects a proposed follow-up to a point in a prepared meeting replay.</p>
      <details>
        <summary>Inspect the source</summary>
        <p>The public case study includes a replay with transcript citations and owner review.</p>
        <a href={guideHash('project-executivelens', 'public-evidence')}>Open the source guide</a>
      </details>
    </figure>
  }

  const example = examples[kind]
  const choice = example.choices[selection]
  return <figure className="gd-example">
    <figcaption>{example.label}</figcaption>
    <div className="gd-example-actions" role="group" aria-label={example.label}>
      {example.choices.map(({ label }, i) => (
        <button key={label} type="button" aria-pressed={i === selection} onClick={() => setSelection(i)}>{label}</button>
      ))}
    </div>
    <div className="gd-example-result" aria-live="polite" aria-atomic="true">
      <strong>{choice.title}</strong>
      <p>{choice.detail}</p>
      <p>{choice.explanation}</p>
    </div>
    <div className="gd-example-actions">
      {'frequency' in choice && <button type="button" onClick={() => void playTone(choice.frequency)}>Hear illustrative tone</button>}
      <button type="button" onClick={() => setSelection(0)}>Reset example</button>
    </div>
  </figure>
}
