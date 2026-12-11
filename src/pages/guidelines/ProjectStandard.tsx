import { Fragment, useState } from 'react'
import source from '../../../public/guidelines/standard.md?raw'
import { readProjectStandard, standardSections } from './standardContent'

const standard = readProjectStandard(source)
export const standardVersion = standard.version

function InlineLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g)
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return <Fragment key={i}>{part}</Fragment>
    const url = new URL(link[2])
    const href = url.origin === 'https://designwhich.works' ? url.pathname + url.hash : url.href
    return <a href={href} key={i}>{link[1]}</a>
  })
}

function CopyBlock({ code, label }: { code: string; label: string }) {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus('Copied.')
    } catch {
      setStatus('Select and copy the text below.')
    }
  }

  return <div className="gd-copy-block">
    <div>
      <button type="button" onClick={() => void copy()}>{label}</button>
      <span role="status">{status}</span>
    </div>
    <pre><code>{code}</code></pre>
  </div>
}

export default function ProjectStandard({ sectionId }: { sectionId: string }) {
  const section = standardSections.find(item => item.id === sectionId)
  if (!section) return null
  const body = standard.bodies.get(section.title)
  if (!body) return null

  return body.split(/\n\n+/).map((block, i) => {
    const code = block.match(/^```text\n([\s\S]+)\n```$/)
    if (code && 'copyLabel' in section) return <CopyBlock code={code[1]} label={section.copyLabel} key={i} />
    if (block.startsWith('- ')) {
      return <ul className="gd-checks" key={i}>
        {block.split('\n- ').map((item, j) => <li key={j}><InlineLinks text={item.replace(/^- /, '')} /></li>)}
      </ul>
    }
    return <p key={i}><InlineLinks text={block.replace(/\n/g, ' ')} /></p>
  })
}
