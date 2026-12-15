import { CATEGORY_LABELS, isRequestAccessProject, visibleProjects } from '../../data/projects'
import { projectGuides } from './projectGuides'
import { standardSections } from './standardContent'
import { libraryLinks } from './libraryLinks'
import { componentCatalog, componentEntries, componentReferencePath, familyStyles, type ComponentEntry } from './componentCatalog'

export type GuideLink = { label: string; to: string }
export type GuideSection = {
  id: string
  title: string
  text?: string
  checks?: string[]
  links?: GuideLink[]
  tokens?: string[]
  componentExample?: (typeof componentCatalog)[number]['example']
  sources?: string[]
  componentEntries?: ComponentEntry[]
  demo?: 'mentra' | 'raahi' | 'jugalbandi' | 'evidence'
}
type GuideArticle = { id: string; title: string; intro: string; sections: GuideSection[]; icon?: string; cover?: string }
export type GuideGroup = { article: GuideArticle; children: GuideArticle[] }

export function guideHash(topic?: string, section?: string) {
  return '#guidelines/' + [topic, section].filter(Boolean).join('/')
}

function topicLink(label: string, topic: string, section?: string): GuideLink {
  return { label, to: guideHash(topic, section) }
}

export const guideAliases = new Map([
  ['workbench', 'components/topics'],
  ['project-cards/component-portfolioslider', 'selection/component-portfolioslider'],
  ['getting-started', 'start-project'],
  ['getting-started/topics', 'start-project/start'],
  ['design-principles', 'start-project/start'],
  ['design-principles/start-with-the-task', 'start-project/start'],
  ['design-principles/show-evidence', 'start-project/practice'],
  ['design-principles/retain-context', 'navigate-and-return/return'],
  ['brand/topics', 'brand/portfolio'],
  ['logos', 'brand'],
  ['logos/portfolio', 'brand/portfolio'],
  ['logos/studio', 'brand/studio'],
  ['authoring', 'review-release/template'],
  ['authoring/template', 'review-release/template'],
  ['authoring/update', 'review-release/update'],
])

export function resolveGuide(hash: string) {
  const match = /^#guidelines\/([^/]+)(?:\/([^/]+))?$/.exec(hash)
  if (!match) return {}
  const [, topic, fragment] = match
  const path = [topic, fragment].filter(Boolean).join('/')
  const [id, sectionId] = (guideAliases.get(path) || guideAliases.get(topic) || path).split('/')
  const article = articles.get(id)
  const component = article && componentEntries.find(entry => entry.family === article.id && entry.id === sectionId)
  const section = article?.sections.find(section => section.id === (component ? 'implementation' : sectionId))
  return { article, section, component }
}

function section(id: string, title: string, text: string, extra: Omit<GuideSection, 'id' | 'title' | 'text'> = {}): GuideSection {
  return { id, title, text, ...extra }
}

function article(id: string, title: string, intro: string, icon: string, ...sections: GuideSection[]): GuideArticle {
  return { id, title, intro, icon, sections }
}

function index(id: string, title: string, intro: string, icon: string, children: GuideArticle[], links: GuideLink[] = [], overview: GuideSection[] = []): GuideGroup {
  return {
    article: article(id, title, intro, icon,
      ...overview, { id: 'topics', title: 'Topics' },
      ...(links.length ? [{ id: 'resources', title: 'Resources', links }] : [])),
    children,
  }
}

export const projectArticles = visibleProjects.flatMap(project => {
  const guide = projectGuides[project.slug]
  if (!guide) return []
  const demo = (['mentra', 'raahi-project', 'jugalbandi'] as const).find(id => project.slug === id)
  const requestAccess = isRequestAccessProject(project)
  const cover = requestAccess ? project.access?.publicPreviewImage : project.cover16x9 || project.image
  return [{ ...article(`project-${project.slug}`, project.name, guide.context, 'file',
    section('design-decision', 'Design decision', guide.decision),
    section('public-evidence', 'Public evidence', guide.evidence, {
      links: [{ label: requestAccess ? 'Open the public glimpse' : 'Open the case study and credits', to: `/${project.slug}/` }],
    }),
    ...(demo ? [section('example', 'Interactive example', 'Illustrative scenario based on the design principle.', {
      demo: demo === 'raahi-project' ? 'raahi' as const : demo,
    })] : []),
    section('review', 'Review the design', guide.review),
  ), cover }]
})

export const projectCategories = new Map(visibleProjects.map(project => [
  `project-${project.slug}`, CATEGORY_LABELS[project.category],
]))

function catalogTopics(existing: GuideArticle[]) {
  return componentCatalog.map(family => {
    const previous = existing.find(item => item.id === family.id)
    const components = componentEntries.filter(entry => entry.family === family.id)
    const sourcePaths = familyStyles[family.id] || []
    const sections: GuideSection[] = [
      { id: 'preview', title: 'Preview', componentExample: family.example },
      section('usage', 'When to use it', family.use),
      { id: 'states', title: 'States and variants', checks: family.states },
      section('review', 'Review checklist', family.checks),
      ...(components.length || sourcePaths.length ? [{
        id: 'implementation', title: 'Portfolio implementation', sources: sourcePaths, componentEntries: components,
      }] : []),
    ]
    const specializedSections = previous?.sections || []
    const merged = sections.map(current => {
      const prior = specializedSections.find(item => item.id === current.id)
      return prior ? { ...prior, ...current, text: current.text || prior.text } : current
    })
    return article(family.id, family.title, family.summary, previous?.icon || 'controls',
      ...merged, ...specializedSections.filter(item => !sections.some(current => current.id === item.id)))
  })
}

export const groups: GuideGroup[] = [
  {
    article: article('start-project', 'Frame the work', 'Start with the person, find the decision that matters, and prototype the behavior before committing to a direction.', 'activity', ...standardSections),
    children: [],
  },
  {
    article: article('portfolio', 'Portfolio page patterns', 'Use the live portfolio to choose a page structure, find the shared components, and see where an experience needs its own controls.', 'layout',
      section('site-navigation', 'Portfolio navigation', 'Keep the shared Parth, Work, and About destinations, the existing utility controls, and the contact action. On small screens, the menu opens as a sheet and the appearance toggle stays available. Guidelines topics, Work filters, and case-study chapters have their own local navigation.', {
        links: [{ label: 'See the shared navigation on Home', to: '/' }, topicLink('Navigation components and source', 'navigation'), topicLink('Sheets and dialogs', 'overlays')],
      }),
      section('discovery', 'Home, Work, and collections', 'Home introduces the practice and leads with selected work. Work lets visitors switch between Editorial, Index, and Arc, and preserves the category filter in the URL. Category pages pair an authored hero or featured project with related entries from the portfolio. Keep the title and access cue recognizable when the same project appears in a different collection.', {
        links: [{ label: 'Browse Work', to: '/work/' }, { label: 'See a category landing page', to: '/ux-design/' }, topicLink('Cards and collection previews', 'project-cards'), topicLink('Search and filters', 'search-and-filters')],
      }),
      section('project-reading', 'Case studies and public glimpses', 'Use the shared project header and chapter rail for long stories. Short practice entries use a concise heading, public evidence, and related links. Request-access pages lead with a public glimpse and keep request status separate from permission. Project-specific visuals and interactions sit inside that reading and access structure.', {
        links: [{ label: 'Read the Mentra opening', to: '/mentra/' }, { label: 'See a short practice entry', to: '/hypercinema/' }, { label: 'See a request-access story', to: '/zentipay/' }, topicLink('Case-study components', 'case-studies')],
      }),
      section('archives', 'Archives, publications, and resources', 'About and Links orient readers to a person, practice, or destination. Research, Process, the Book, Motion, the Playbook, and the Graveyard organize material by the way people browse it. Keep the item title, attribution, and return path visible when someone opens a detail or preview.', {
        links: [{ label: 'Browse About', to: '/about/' }, { label: 'Inspect the Process archive', to: '/process/' }, { label: 'Browse the research collection', to: '/mit/' }, { label: 'See the Motion collection', to: '/motion/' }, topicLink('Media and lightboxes', 'media-components')],
      }),
      section('participation', 'Notes, requests, and AI help', 'Notes distinguishes sample entries from visitor notes and moderation from publication. Access requests distinguish receipt from approval. Ask Parth is a portfolio guide, with a cursor entry and a chat surface. A proposal that changes an external system needs the separate human review pattern.', {
        links: [{ label: 'See the Notes board', to: '/notes/' }, topicLink('Forms and feedback', 'forms-and-feedback'), topicLink('AI assistants and chat', 'ai-assistants'), topicLink('Review an AI suggestion', 'review-ai-output')],
      }),
      section('experiences', 'Studios, simulations, and interactive worlds', 'Dedicated experiences can use a workspace or full-screen shell with task-specific controls and a clear way back. Keep the underlying project story or a usable alternative available. Review the experience with keyboard and touch, in reduced motion, before and after a reset, and when the interactive renderer is unavailable.', {
        links: [{ label: 'Browse project experiences', to: '/project-experiences/' }, { label: 'Explore After Hours', to: '/after-hours/' }, { label: 'Open the Design Studio', to: '/studio/' }, topicLink('Interactive demo components', 'interactive-demos'), topicLink('Canvas controls', 'editor-and-canvas')],
      }),
      section('recovery', 'Unavailable pages and optional features', 'Provide a direct way back to Home or Work from an unknown address. When an optional preview or renderer fails, leave the public story usable and offer a retry or an alternate artifact when one exists.', {
        links: [topicLink('Loading and recovery states', 'status-and-loading'), topicLink('Review and release', 'review-release')],
      }),
    ),
    children: [],
  },
  index('foundations', 'Foundations', 'Use shared rules for layout, type, color, materials, media, motion, writing, and accessibility.', 'palette', [
    article('layout', 'Layouts and devices', 'Protect the content’s reading order and change the arrangement as available space changes.', 'layout',
      section('desktop', 'Desktop', 'Use the outer gutter for alignment. Give proof media the full content width when details need space, and keep long prose in a narrower reading measure.'),
      section('tablet', 'Tablet', 'Test both orientations. Move auxiliary columns below the text when they begin to compete with the reading measure.'),
      section('mobile', 'Mobile', 'Stack the case-study overview in narrative, role, team, and timeline order. Keep captions with media and chapter controls clear of the safe area.')),
    article('color', 'Color', 'Choose colors by their role on the surface and verify the pairing in both themes.', 'palette',
      section('roles', 'Color roles', 'Use canvas, elevated surface, and ink roles before choosing an accent. Verify muted body text against its actual background.', { tokens: ['--bg', '--surface', '--ink', '--ink-40'] }),
      section('project-accents', 'Project accents', 'Use a project color in its own evidence and supporting emphasis. Keep the surrounding controls readable in light and dark appearance.')),
    article('typography', 'Typography', 'Give titles, reading text, and metadata distinct jobs.', 'type',
      section('families', 'Type families', 'Use Nikolas for large editorial headings and General Sans for interface and reading text. Use the readable serif stack for small editorial text where the display face would be difficult to read.', { tokens: ['--display', '--sans', '--serif-read'] }),
      section('scale', 'Reading sizes', 'Set long body text on the base scale and keep its line height generous. Portfolio labels often use General Sans at a compact size, including where the legacy --mono token is used. Test a long heading, a caption, and a paragraph together at a phone width.', { tokens: ['--text-base', '--text-lg', '--lh-base', '--lh-relaxed'] })),
    article('spacing', 'Spacing', 'Use spacing to group relationships and reserve lines for boundaries that matter.', 'spacing',
      section('alignment', 'Alignment', 'Align reading content and the project hero within the shared frame. The fixed site navigation uses its own viewport insets. Keep focus, touch targets, and media controls clear of those insets.', { tokens: ['--gutter', '--radius', '--radius-lg'] }),
      section('rhythm', 'Section rhythm', 'Keep captions close to their assets and give different chapters more breathing room. Use a divider where it explains a comparison or control boundary.')),
    article('glass', 'Glass and surfaces', 'Choose a material by the job it needs to do over nearby content.', 'layers',
      section('material', 'Material strength', 'Keep reading areas solid where text needs a stable background. Use subtle, default, or strong glass in shared chrome according to the content beneath it.', { tokens: ['--glass-subtle-bg', '--glass-default-bg', '--glass-strong-bg'] }),
      section('contrast', 'Contrast in context', 'Review a glass control over the lightest and darkest content it can cross, including its selected and focused states.')),
    article('imagery', 'Imagery and media', 'Treat images, films, and models as evidence with a caption and an author.', 'layout',
      section('select', 'Select the artifact', 'Use the published artifact when it demonstrates the decision. Identify mockups, prepared replays, and explorations in the caption and preserve credit from the original source.'),
      section('present', 'Present the artifact', 'Keep images at their usable aspect ratio. Provide descriptive alternative text for informative images, captions for spoken video, and a still or written equivalent for an interactive proof. Identify automatically generated captions and review names, technical terms, timing, and meaningful sounds before treating the track as verified.')),
    article('motion', 'Motion', 'Use motion to explain sequence, response, or change of state.', 'activity',
      section('state', 'Show change of state', 'Keep the before and after states recognizable. For UI feedback, use the shared duration tokens and avoid delaying the result.', { tokens: ['--motion-fast', '--motion-slow'] }),
      section('controls', 'Let people control playback', 'Offer a pause or replay when motion carries information. Keep a static or immediate equivalent for reduced motion, and pause offscreen renderers and hidden tabs.', { links: [{ label: 'Explore the motion case studies', to: '/motion/' }] })),
    article('accessibility', 'Accessibility', 'Review the whole journey with keyboard, touch, magnification, and a screen reader.', 'accessibility',
      section('keyboard', 'Keyboard and focus', 'Use semantic controls with a visible focus indicator. Move focus into a modal, support Escape, and restore focus to its trigger.'),
      section('reading', 'Reading order and status', 'Make the heading order match the visual reading order. Give asynchronous status a meaningful announcement and keep the result visible.'),
      section('reflow', 'Reflow and input', 'Test narrow and enlarged text, both themes, and reduced motion. Provide a control for a task that otherwise depends on hover, swipe, or drag.', { links: [{ label: 'Read the portfolio accessibility notes', to: '/accessibility' }] })),
    article('writing', 'Writing', 'Explain the decision using the vocabulary and evidence the reader can inspect.', 'pen',
      section('labels', 'Action labels', 'Name what the action does and which object it affects. Use sentence case and preserve real product names and acronyms.'),
      section('claims', 'Claims and credits', 'State the contributor, role, evidence, and status of the work. Describe outcomes at the level supported by the public material.')),
  ], [{ label: 'Inspect light and dark color tokens in the demo', to: libraryLinks.demo + '#tokens' }, { label: 'Read the portfolio accessibility notes', to: '/accessibility' }], [
    section('color', 'Color', 'Keep reading surfaces neutral and establish a distinct role for links and selection. Verify the same text, control, and focus pairing in both appearances.', { tokens: ['--bg', '--surface', '--ink'] }),
    section('typography', 'Typography', 'Check the hierarchy with a real project title, a paragraph, and a credit line. Each should read at its intended distance.'),
    section('spacing', 'Spacing', 'Align the frame and major sections to the outer gutter. Use smaller intervals to keep the caption and its artifact together.', { tokens: ['--gutter', '--radius-lg'] }),
    section('glass', 'Glass', 'Use glass for chrome that needs to sit above content. Verify that the content behind it leaves labels and controls readable.'),
  ]),
  index('components', 'Components', 'Explore UI families, live examples, states, and the code that implements them in the portfolio.', 'layout', catalogTopics([
    article('evidence', 'Citations and evidence', 'Make it possible to inspect a claim and return to the point where it was made.', 'book',
      section('citation', 'Place the evidence near the claim', 'Give evidence a recognizable label and include attribution in the same reading context. Use an image, timestamp, or source passage that shows the relevant decision.', { demo: 'evidence' }),
      section('states', 'Describe the evidence state', 'Label proposed behavior, illustrative examples, and public glimpses at the point of use.', { links: [topicLink('ExecutiveLens project guide', 'project-executivelens'), topicLink('Clawed project guide', 'project-clawed-chat')] })),
    article('navigation', 'Navigation and overlays', 'Keep the current place and the way back recognizable.', 'layout',
      section('navigation', 'Persistent destinations', 'The portfolio uses a fixed desktop bar and a compact mobile sheet for its main destinations. Local chapter rails, breadcrumbs, and collection filters serve the page beneath it. Use a visible current state and check that each layer clears the safe area.'),
      section('overlays', 'Temporary surfaces', 'Use a modal when a task needs attention before returning. Give it a visible close action and restore focus to the original trigger.')),
    article('project-cards', 'Project cards', 'Give someone enough information to choose their next project.', 'file',
      section('identity', 'Recognize the project', 'Keep title, category, and visual treatment consistent across views. Use stable aspect ratios and check overlay contrast before hover.'),
      section('access', 'Describe access', 'Use the quick glimpse label on request-access work and target its public case study.', { links: [{ label: 'See the Work index', to: '/work' }] })),
    article('case-studies', 'Case-study openings', 'Let the reader find the brief, role, early proof, and full story.', 'book',
      section('opening', 'Opening order', 'Use one title and a concise introduction. Full case studies can add up to three discipline tags, an applicable primary action, one hero, and an overview. Short practice entries lead with their artifact and compact context. Place the strongest public proof early.'),
      section('chapters', 'Chapter controls', 'Use a compact set of primary destinations. For longer stories, make the active chapter visible and put the full list in the chapter menu.', { links: [topicLink('Mentra project guide', 'project-mentra')] })),
    article('media-components', 'Media and lightboxes', 'Let people inspect an artifact without losing their place.', 'layout',
      section('open-preview', 'Open and close the preview', 'Give a preview trigger a descriptive name and make the controls available by touch and keyboard. Return focus to the same trigger after dismissal.'),
      section('fallbacks', 'Playback and fallbacks', 'Provide a poster or screenshot, a caption, and an ordinary source link where available. Start evidence films through a named action. Muted motion previews can demonstrate the idea when a pause control or still equivalent is available. Respect reduced motion and keep audio opt-in.')),
    article('forms-and-feedback', 'Forms and feedback', 'Make submission, progress, and recovery legible around the action.', 'controls',
      section('controls', 'Choose the control', 'Use a link for a destination and a button for a change in place. Keep visible labels attached to fields, and explain any format the person needs to provide.'),
      section('feedback', 'Make recovery local', 'Place feedback by the field or action that caused it. Keep valid input when something fails and give a recovery action for errors that can be retried.')),
    article('request-access', 'Request access', 'Start with a usable public story and give the visitor an explicit way to request more.', 'book',
      section('public-glimpse', 'Public glimpse', 'Use approved previews and contextual captions. Link to the original request flow for deeper materials.'),
      section('private-delivery', 'Private delivery', 'Keep confidential assets and information out of the shipped files. Review the built output as well as what appears on screen.', { links: [topicLink('TransFi public guide', 'project-transfi-project'), topicLink('ZentiPay public guide', 'project-zentipay')] })),
    article('interactive-demos', 'Interactive demos', 'Use a bounded example so someone can try the decision, see its effect, and reset it.', 'activity',
      section('start', 'Set expectations', 'Label synthetic values and prepared replays. Keep an explanation of the interaction visible beside it.'),
      section('review', 'Review the experience', 'Check keyboard and touch controls, the reset path, reduced motion, and whether the example can be understood without sound.', { links: [
        topicLink('Try a glasses handoff', 'project-mentra', 'example'),
        topicLink('Try a location decision', 'project-raahi-project', 'example'),
        topicLink('Try a gesture response', 'project-jugalbandi', 'example'),
      ] })),
  ]), [{ label: 'Read the plain-text component reference', to: componentReferencePath }, { label: 'Browse the project reference', to: guideHash('projects') }], [
    section('start-with-the-task', 'Start with the task', 'Use a project card when someone needs to choose what to read next. Use a chapter menu to move within a story. Open an overlay when someone needs to inspect an artifact and return to the same place.'),
  ]),
  {
    article: article('library', 'Use the design system', 'Try the web components, download a starter, or give the Project Design Standard to Codex.', 'controls',
      section('try', 'Try the web library', 'Try buttons, form recovery, dialogs, surfaces, and AI review in the playground. Change their states, inspect the resulting HTML, and compare live color tokens in both appearances.', {
        links: [{ label: 'Open the component demo', to: libraryLinks.demo }, topicLink('Search the complete portfolio component reference', 'components', 'topics'), topicLink('Try a complete review flow with Handoff', 'handoff')],
      }),
      section('download', 'Download the web starter', 'Unzip the starter and open demo/index.html. Copy the token and component styles into your project. The README includes the GitHub package import and the optional script for theme controls and dialogs.', {
        links: [{ label: 'Download web starter ZIP', to: libraryLinks.starter }, { label: 'Download Handoff starter ZIP', to: libraryLinks.handoffStarter }, { label: 'View the public GitHub repository', to: libraryLinks.github }],
      }),
      section('skill', 'Use the Codex skill', 'Unzip the skill and copy the whole designwhich-design-system folder into your Codex skills directory. Invoke it when framing a project, building with this design system, or reviewing an implementation. It includes the standard and component reference for offline use.', {
        links: [{ label: 'Download Codex skill ZIP', to: libraryLinks.skill }, { label: 'View the skill on GitHub', to: libraryLinks.github + '/tree/main/skills/designwhich-design-system' }],
      }),
    ),
    children: [],
  },
  index('patterns', 'Patterns', 'Combine components into a complete journey, including the states between screens.', 'layers', [
    article('handoff', 'Handoff review flow', 'Try a complete release review. Handoff combines navigation, search, status badges, evidence disclosures, form validation, and a confirmation dialog.', 'activity',
      section('try', 'Try the full flow', 'Open the review queue, choose a release, and inspect its prepared evidence. Approve the handoff or request changes with a note. Confirm your decision, then find it in review history.', {
        links: [
          { label: 'Open Handoff', to: libraryLinks.handoff },
          { label: 'Open the checkout receipt handoff', to: libraryLinks.handoff + '#/review/checkout-receipt' },
          { label: 'Browse review history', to: libraryLinks.handoff + '#/history' },
        ],
      }),
      section('starter', 'Use Handoff as a starter', 'Download the source and shared components, then serve the extracted folder with a local static server. The README shows how to start it and where to replace the sample queue, evidence, and review storage.', {
        links: [
          { label: 'Download Handoff starter ZIP', to: libraryLinks.handoffStarter },
          { label: 'Browse Handoff source on GitHub', to: libraryLinks.github + '/tree/main/handoff' },
        ],
      }),
      section('components', 'See the components work together', 'The queue pairs search and status filters with cards and badges. The detail page keeps evidence next to the decision. The form preserves entered values on review or cancellation, asks for a note when changes are requested, and shows a receipt after confirmation.', {
        links: [
          topicLink('Search, filters, and results', 'search-and-filters'),
          topicLink('Forms and validation', 'forms-and-feedback'),
          topicLink('Dialogs and focus', 'overlays'),
        ],
      }),
      section('data', 'About the review data', 'The releases, evidence, and sample decisions are illustrative. New reviews are saved in the current browser and appear in the queue, the handoff detail, and review history.')),
    article('navigate-and-return', 'Navigate and return', 'Help someone find a detail, inspect it, and resume the original task.', 'layout',
      section('entry', 'Make the entry recognizable', 'Give the destination or object a specific name. Keep the current view, filters, and selection visible before someone opens a detail.', {
        links: [topicLink('Navigation bars and wayfinding', 'navigation'), topicLink('Search, filters, and results', 'search-and-filters')],
      }),
      section('detail', 'Choose the detail surface', 'Use a separate page for a destination someone may bookmark. Use a lightbox, popover, or sheet when the original context still matters and the detail is brief.', {
        links: [topicLink('Menus, dialogs, and sheets', 'overlays'), topicLink('Images and lightboxes', 'media-components')],
      }),
      section('return', 'Return to the same place', 'Close or leave the detail. Check that keyboard focus returns to the opener and that the original scroll position, filters, and selection are available.', {
        links: [topicLink('Try the Raahi location decision', 'project-raahi-project', 'example')],
      })),
    article('submit-and-recover', 'Submit and recover', 'Make it clear what is ready, what has been sent, and what to do if the action fails.', 'controls',
      section('before-submit', 'Before submission', 'Show what the action will change. Use visible field labels and put the expected format or consequence next to the input or button.', {
        links: [topicLink('Forms and validation', 'forms-and-feedback'), topicLink('Buttons and links', 'buttons')],
      }),
      section('after-submit', 'After submission', 'Keep the request state visible while work is pending. Confirm once after success. If the action fails, preserve usable entries and make the retry path explicit.', {
        links: [topicLink('Loading and feedback', 'status-and-loading'), topicLink('See the ZentiPay public guide', 'project-zentipay')],
      }),
      section('try-recovery', 'Try the failure path', 'Test invalid input, a slow response, and a failed request. Check that a second attempt produces a clear result and that a repeated activation cannot accidentally repeat an irreversible action.')),
    article('review-ai-output', 'Review an AI suggestion', 'Make a suggested action inspectable before any external change is approved.', 'book',
      section('suggest', 'Identify the suggestion', 'Identify the assistant and its scope. Show the proposed action, the object it affects, and the evidence supporting it in the same reading context.', {
        links: [topicLink('AI assistants, chat, and review', 'ai-assistants'), topicLink('Evidence and citations', 'evidence')],
      }),
      section('review', 'Give the person a choice', 'Make it possible to inspect the source, edit or dismiss the suggestion, and explicitly approve a change. Keep a person’s input available when generation fails or stops.', {
        links: [topicLink('See the ExecutiveLens evidence', 'project-executivelens', 'public-evidence'), topicLink('See the proposed Clawed approval flow', 'project-clawed-chat', 'public-evidence'), topicLink('Try human approval and review history in Handoff', 'handoff')],
      }),
      section('outcome', 'Confirm what happened', 'Show the recorded result after approval. Identify what the system did, what is still pending, and how a person can recover.')),
  ]),
  {
    article: article('review-release', 'Review and release', 'Use the same checks when auditing an existing page, reviewing a change, or preparing a release.', 'accessibility',
      section('audit-page', 'Audit an existing page', 'Start with the page’s primary task and identify the shared components it uses. Compare the rendered page and source against the foundation or component rule. Record the route, state, expected behavior, and observed behavior for each mismatch. When an established portfolio pattern meets the same user need, update the reference with a live example. Record accessibility, privacy, and recovery failures as issues.', {
        links: [topicLink('Search the component directory', 'components', 'topics'), topicLink('Read the accessibility foundation', 'accessibility'), topicLink('Compare portfolio page patterns', 'portfolio')],
      }),
      section('review-flow', 'Review a changed flow', 'Walk the primary task and a realistic failure path. Verify keyboard and touch, reflow, theme contrast, reduced motion, and return focus where relevant. Capture the baseline and the result of the fix.', {
        links: [topicLink('Choose a workflow pattern', 'patterns'), topicLink('Check layouts and devices', 'layout')],
      }),
      section('release', 'Before release', 'Record the standard version, exceptions, and verification evidence. Check the built output as well as the working preview. Use the release checklist for the detailed checks.', {
        links: [topicLink('Review the standard’s release checklist', 'start-project', 'review')],
      }),
      section('template', 'Document a change', 'Capture the design decision, the public artifact that demonstrates it, and one check another person can run.', {
        checks: ['Credit the source, distinguish shipped behavior from a proposal, and describe what remains unverified.'],
        links: [topicLink('Copy the decision template', 'start-project', 'decisions')],
      }),
      section('update', 'Maintain the reference', 'Update the matching guide when a shared component, attribution, access level, or design decision changes. Preserve the topic and section IDs in shared links.'),
    ),
    children: [],
  },
  index('projects', 'Projects', 'Examples of how shared principles apply to different products, platforms, and materials.', 'file', projectArticles),
  {
    article: article('brand', 'Brand and assets', 'Find the portfolio signature, the studio brand kit, and reusable downloads in one place.', 'palette',
      section('portfolio', 'Portfolio identity', 'Use the existing portfolio signature and editorial type. Keep original project marks and contributor credits together.', { links: [{ label: 'View the portfolio signature', to: '/Assets/favicon.svg' }] }),
      section('studio', 'Design for Studio', 'Use the stacked studio wordmark or the compact D where the studio name is already clear. The published kit includes identity rules, applications, type, and color tokens.', {
        links: [{ label: 'Download the existing studio brand kit', to: '/guidelines-assets/design-for-studio-brand-kit.zip' }],
      }),
      { id: 'downloads', title: 'Reusable downloads', links: [
        { label: 'Read the plain-text Project Design Standard', to: '/guidelines/standard.md' },
        { label: 'Download the web starter tokens', to: '/guidelines/web-tokens.css' },
        { label: 'Read the plain-text component reference', to: componentReferencePath },
      ] },
      { id: 'resources', title: 'Design references', links: [
        { label: 'NALEJ guidelines template', to: 'https://parthawe.github.io/nalej-design-guidelines/#guidelines/workbench' },
        { label: 'Apple Human Interface Guidelines', to: 'https://developer.apple.com/design/human-interface-guidelines' },
      ] },
    ),
    children: [],
  },
]

export const articles = new Map(groups.flatMap(group =>
  [group.article, ...group.children].map(article => [article.id, article] as const),
))
