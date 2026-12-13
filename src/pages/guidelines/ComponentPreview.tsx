import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import PointerCursorGlyph from '../../components/PointerCursorGlyph'
import PortfolioSlider from '../../components/PortfolioSlider'
import { type componentCatalog } from './componentCatalog'

const cover = '/Assets/Projects/SaidOverDinner/cover-wide.webp'
const coverAlt = 'Three illustrated place settings with a shared painted dish on a warm tablecloth'
const artCaption = 'Said Over Dinner · Public case-study artwork'
const route = '/said-over-dinner/'

type Example = (typeof componentCatalog)[number]['example']

function PreviewDialog({ image = false }: { image?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {image ? <img className="gd-preview-image" src={cover} alt={coverAlt} loading="lazy" /> : 'Open preview'}
      {image && <span className="gd-preview-image-name">Enlarge image</span>}
    </button>
    {image && <p>{artCaption}</p>}
    <dialog className="gd-preview-dialog" ref={dialog} aria-labelledby={id}>
      <div className="gd-preview-row">
        <strong id={id}>{image ? 'Said Over Dinner image preview' : 'Preview details'}</strong>
        <form method="dialog"><button type="submit">Close</button></form>
      </div>
      {image ? <img className="gd-preview-image" src={cover} alt={coverAlt} loading="lazy" />
        : <p>Close this dialog or press Escape to return to the control that opened it.</p>}
    </dialog>
  </>
}

function AiPreview() {
  const [prompt, setPrompt] = useState('')
  const [outcome, setOutcome] = useState('Answer with sources')
  const [phase, setPhase] = useState('Ready')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  return <>
    <p>Prepared simulation. Prompts stay in this example.</p>
    <form onSubmit={event => {
      event.preventDefault()
      if (!prompt.trim()) return
      window.clearTimeout(timer.current)
      setPhase('Working')
      timer.current = window.setTimeout(() => setPhase(outcome), 450)
    }}>
      <label>Example prompt<input required value={prompt} onChange={event => setPrompt(event.target.value)} placeholder="Where can I see the table design?" /></label>
      <label>Preview outcome<select value={outcome} onChange={event => setOutcome(event.target.value)}>
        <option>Answer with sources</option><option>Uncertain</option><option>Offline</option><option>Review required</option>
      </select></label>
      <div className="gd-preview-row">
        <button type="submit" disabled={phase === 'Working'}>Send prompt</button>
        {phase === 'Working' && <button type="button" onClick={() => {
          window.clearTimeout(timer.current)
          setPhase('Stopped')
        }}>Stop</button>}
      </div>
    </form>
    <div className="gd-preview-panel" aria-busy={phase === 'Working'}>
      <strong role="status">{phase}</strong>
      {phase === 'Answer with sources' && <p>See the public photographs in the <a href={route}>Said Over Dinner case study</a>.</p>}
      {phase === 'Uncertain' && <p>The available source shows the table and its interaction. It does not establish audience adoption.</p>}
      {phase === 'Offline' && <p>The assistant is unavailable. Your prompt is still here. Retry or <a href="/work">browse the work directly</a>.</p>}
      {phase === 'Review required' && <><p>Review the proposed action before approval. This demonstration changes only this panel.</p><button type="button" onClick={() => setPhase('Approved locally')}>Approve example</button></>}
    </div>
  </>
}

function Playback() {
  const [show, setShow] = useState(false)
  return <>
    <button type="button" aria-expanded={show} onClick={() => setShow(value => !value)}>{show ? 'Close player' : 'Open captioned player'}</button>
    {show && <video className="gd-preview-image" controls playsInline preload="metadata" aria-label="MONIAC Machine project film">
      <source src="/Assets/films/moniac-machine.mp4" type="video/mp4" />
      <track src="/Assets/captions/moniac-machine.en.vtt" kind="captions" srcLang="en" label="English" />
    </video>}
    <p><a href="/moniac-machine/">Read the MONIAC Machine case study</a></p>
  </>
}

function StatusPreview() {
  const [status, setStatus] = useState('Idle')
  const messages: Record<string, string> = {
    Idle: 'Ready to load saved work.',
    Loading: 'Loading saved work…',
    Empty: 'No saved work yet.',
    Success: 'Saved work loaded.',
    Error: 'Saved work could not load.',
  }
  return <>
    <label>Preview state<select value={status} onChange={event => setStatus(event.target.value)}>{Object.keys(messages).map(item => <option key={item}>{item}</option>)}</select></label>
    <p role="status">{messages[status]}</p>
    {status === 'Error' && <button type="button" onClick={() => setStatus('Success')}>Retry</button>}
  </>
}

function SearchPreview() {
  const [query, setQuery] = useState('')
  const results = ['ExecutiveLens', 'Jugalbandi', 'Mentra', 'Raahi', 'Said Over Dinner'].filter(item => item.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <label>Filter example projects<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
    <button type="button" onClick={() => setQuery('')} disabled={!query}>Clear filter</button>
    <p role="status">{results.length ? `${results.length} projects found.` : 'No matches. Try another project name.'}</p>
    {results.length > 0 && <ul>{results.map(item => <li key={item}>{item}</li>)}</ul>}
  </>
}

function FormPreview() {
  const [address, setAddress] = useState('')
  const [status, setStatus] = useState('')
  const id = useId()
  return <form noValidate onSubmit={event => {
    event.preventDefault()
    setStatus(event.currentTarget.checkValidity() ? 'Example saved locally.' : 'Enter an email address in the format name@example.com.')
  }}>
    <label>Email address<input required type="email" value={address} onChange={event => {
      setAddress(event.target.value)
      setStatus('')
    }} aria-describedby={id} aria-invalid={status.startsWith('Enter') || undefined} /></label>
    <button type="submit">Save example</button>
    <p role="status" id={id}>{status}</p>
  </form>
}

function DataPreview() {
  const [ascending, setAscending] = useState(true)
  const rows = [['Concept', '1'], ['Pilot', '3'], ['Release', '6']]
  return <table>
    <caption>Illustrative delivery stages</caption>
    <thead><tr><th scope="col">Stage</th><th scope="col" aria-sort={ascending ? 'ascending' : 'descending'}><button type="button" onClick={() => setAscending(value => !value)}>Week {ascending ? '↑' : '↓'}</button></th></tr></thead>
    <tbody>{(ascending ? rows : rows.reverse()).map(([stage, week]) => <tr key={stage}><th scope="row">{stage}</th><td>{week}</td></tr>)}</tbody>
  </table>
}

function Choice({ label, options, children }: { label: string; options: string[]; children: (value: string) => ReactNode }) {
  const [value, setValue] = useState(options[0])
  return <>
    <label>{label}<select value={value} onChange={event => setValue(event.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select></label>
    {children(value)}
  </>
}

function NumericControl({ canvas = false }: { canvas?: boolean }) {
  const [value, setValue] = useState(100)
  return <>
    <label>{canvas ? 'Canvas zoom' : 'Response level'}<PortfolioSlider min={50} max={150} step={10} value={value} onChange={event => setValue(Number(event.target.value))} /></label>
    <div className="gd-preview-row"><output>{value}%</output><button type="button" onClick={() => setValue(100)}>Reset</button></div>
    <div className="gd-preview-meter" aria-hidden="true"><span style={{ width: `${value / 1.5}%` }} /></div>
  </>
}

function ActionPreview() {
  const [status, setStatus] = useState('Draft')
  return <>
    <div className="gd-preview-row">
      <button type="button" className="gd-preview-primary" onClick={() => setStatus('Example saved')}>Save example</button>
      <button type="button" onClick={() => setStatus('Draft')}>Reset</button>
      <a href="#guidelines/icons-and-arrows">See arrow rules <span aria-hidden="true">→</span></a>
    </div>
    <p role="status">{status}</p>
  </>
}

function PointerPreview() {
  const [visible, setVisible] = useState(true)
  return <>
    <label className="gd-preview-toggle"><input type="checkbox" checked={visible} onChange={event => setVisible(event.target.checked)} /> Show guide cursor</label>
    <div className="gd-preview-row">
      <span className="gd-preview-cursor-native">Native control cursor</span>
      {visible && <span className="gd-preview-guide"><PointerCursorGlyph size={24} /> Guide pointer</span>}
    </div>
  </>
}

function renderExample(example: Example) {
  switch (example) {
    case 'pointer': return <PointerPreview />
    case 'icons': return <ul className="gd-preview-icon-key">
      {[['←', 'Previous destination'], ['→', 'Next destination'], ['↗', 'External destination'], ['⌄', 'Reveal details'], ['×', 'Dismiss']].map(([glyph, label]) =>
        <li key={label}><span aria-hidden="true">{glyph}</span>{label}</li>)}
    </ul>
    case 'buttons': return <ActionPreview />
    case 'selection': return <>
      <fieldset><legend>Example view</legend>
        <label className="gd-preview-toggle"><input type="radio" name="gd-view" defaultChecked /> Grid</label>
        <label className="gd-preview-toggle"><input type="radio" name="gd-view" /> List</label>
        <label className="gd-preview-toggle"><input type="checkbox" defaultChecked /> Show labels</label>
      </fieldset>
      <NumericControl />
    </>
    case 'form': return <FormPreview />
    case 'status': return <StatusPreview />
    case 'nav': return <div className="gd-preview-panel"><nav className="gd-preview-row" aria-label="Example primary navigation">
      <a href="/">Parth</a><a href="/work/">Work</a><a href="/about/">About</a>
      </nav><details><summary>Browse chapters</summary><ul><li><a href="#guidelines/navigation/states">States</a></li><li><a href="#guidelines/navigation/review">Review</a></li></ul></details></div>
    case 'dialog': return <PreviewDialog />
    case 'glass': return <Choice label="Glass strength" options={['Standard', 'Subtle', 'Strong', 'Solid']}>{value =>
      <div className="gd-preview-glass"><div className="gd-preview-glass-panel" data-material={value.toLowerCase()}>
        <strong>{value} surface</strong><p>Layered controls over the same underlying texture.</p><a href="#guidelines/glass">See surface tokens</a>
      </div></div>
    }</Choice>
    case 'search': return <SearchPreview />
    case 'card': return <a href={route} className="gd-preview-card"><img className="gd-preview-image" src={cover} alt="" loading="lazy" /><strong>Said Over Dinner <span aria-hidden="true">→</span></strong><span>Two-person touchscreen installation</span></a>
    case 'image': return <PreviewDialog image />
    case 'playback': return <Playback />
    case 'data': return <DataPreview />
    case 'article': return <div className="gd-preview-panel"><strong>Project overview</strong><p>A touchscreen table brings two meal memories into one illustrated dish.</p><details><summary>Read the decision</summary><p>Orient each place setting toward its participant, then bring both contributions into the shared center.</p></details></div>
    case 'evidence': return <div className="gd-preview-panel"><strong>Claim</strong><p>Separate place settings help visitors tell whose turn it is.</p><details><summary>Inspect the public evidence</summary><p><a href={route}>Open the installation replay and project credits</a></p></details></div>
    case 'ai': return <AiPreview />
    case 'access': return <Choice label="Access state" options={['Public glimpse', 'Access required', 'Request received']}>{value =>
      <div className="gd-preview-panel"><strong role="status">{value}</strong><p>{value === 'Request received' ? 'The example request is recorded. A reviewer still needs to grant access.' : 'The public project summary remains available.'}</p></div>
    }</Choice>
    case 'motion': return <Choice label="Show transition" options={['Expanded', 'Collapsed']}>{value =>
      <div className="gd-preview-motion" data-expanded={value === 'Expanded'}><span /></div>
    }</Choice>
    case 'interactive': return <NumericControl />
    case 'canvas': return <NumericControl canvas />
    case 'layout': return <Choice label="Panel layout" options={['Split', 'Stacked']}>{value =>
      <div className="gd-preview-layout" data-stacked={value === 'Stacked'}><div><strong>Main content</strong><p>Primary reading region.</p></div><div><strong>Details</strong><p>Supporting panel.</p></div></div>
    }</Choice>
    case 'type': return <div className="gd-preview-panel"><strong className="gd-preview-title">An editorial title</strong><p>Readable body text with line spacing that supports sustained reading.</p><small>Evidence caption · Original project source</small></div>
    case 'theme': return <Choice label="Example appearance" options={['Light', 'Dark']}>{value =>
      <div className="gd-preview-theme" data-example-theme={value.toLowerCase()}><strong>{value} appearance</strong><p>Text, surface, and link roles adapt together.</p><a href="#guidelines/color">Review the color roles</a></div>
    }</Choice>
  }
}

export default function ComponentPreview({ example }: { example: Example }) {
  return <figure className="gd-component-preview"><figcaption>Interactive example</figcaption>{renderExample(example)}</figure>
}
