export const standardPath = '/guidelines/standard.md'
export const starterCssPath = '/guidelines/web-tokens.css'

export const standardSections = [
  { id: 'start', title: 'Frame the work', copyLabel: 'Copy kickoff instruction' },
  { id: 'brief', title: 'Decision brief', copyLabel: 'Copy brief template' },
  { id: 'practice', title: 'Try it on real work' },
  { id: 'rules', title: 'Required design rules' },
  { id: 'defaults', title: 'Platform defaults' },
  { id: 'decisions', title: 'Record project decisions', copyLabel: 'Copy decision template' },
  { id: 'review', title: 'Review before release' },
] as const

export function readProjectStandard(source: string) {
  const sections = source.replace(/\r\n/g, '\n').split(/^## /m)
  const preface = sections.shift() || ''
  const version = preface.match(/^Version (\d+\.\d+\.\d+)\b/m)?.[1]
  const bodies = new Map(sections.map(section => {
    const endOfHeading = section.indexOf('\n')
    return [section.slice(0, endOfHeading), section.slice(endOfHeading + 1).trim()] as const
  }))
  return { version, bodies }
}
