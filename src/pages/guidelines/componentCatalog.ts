import { componentPurposes } from './componentPurposes'

type ComponentFamily = {
  id: string
  title: string
  summary: string
  use: string
  states: string[]
  checks: string
  example: 'pointer' | 'icons' | 'buttons' | 'selection' | 'form' | 'status' | 'nav' | 'dialog' | 'glass' | 'search' | 'card' | 'image' | 'playback' | 'data' | 'article' | 'evidence' | 'ai' | 'access' | 'motion' | 'interactive' | 'canvas' | 'layout' | 'type' | 'theme'
}

export const componentCatalog: ComponentFamily[] = [
  {
    id: 'pointer-and-cursors', title: 'Pointers and cursors', example: 'pointer',
    summary: 'Native cursors, collaborator pointers, and the portfolio guide cursor.',
    use: 'Let the native cursor communicate the target. An optional guide or collaborator pointer can annotate the page while leaving pointer hit-testing and keyboard navigation intact.',
    states: ['Native pointer', 'Guide idle or speaking', 'Pointer over a control', 'Guide hidden on touch or reduced motion'],
    checks: 'Check that the guide never covers a control or intercepts input. Give keyboard and touch users a visible control for opening the same help.',
  },
  {
    id: 'icons-and-arrows', title: 'Icons and arrows', example: 'icons',
    summary: 'Directional symbols, chevrons, close icons, and brand marks.',
    use: 'Use an arrow for travel, a chevron for disclosure, and a cross for dismissal. Pair an unfamiliar symbol with a label. Reserve identity marks for the product or brand they represent.',
    states: ['Go back', 'Go forward', 'Open external destination', 'Expand or collapse', 'Close'],
    checks: 'Give icon-only controls an action name. Hide decorative graphics from assistive technology. Mirror logical direction in right-to-left layouts where appropriate.',
  },
  {
    id: 'buttons', title: 'Buttons and links', example: 'buttons',
    summary: 'Primary, secondary, quiet, destructive, and directional actions.',
    use: 'Use a button to change state and a link to go somewhere. Establish one primary action per decision. Put destructive confirmation at the point where the consequence becomes clear.',
    states: ['Rest', 'Hover', 'Focus', 'Pressed', 'Busy', 'Unavailable'],
    checks: 'Check keyboard activation and visible focus. Give unavailable actions a reason when someone needs it to proceed. Preserve enough text to explain what the action changes.',
  },
  {
    id: 'selection', title: 'Tabs, toggles, and sliders', example: 'selection',
    summary: 'Single choices, independent settings, filters, and numeric ranges.',
    use: 'Use tabs for in-place panels, radio buttons for one choice, and a switch or checkbox for an independent setting. Use links for views with their own URLs, as Work does. For numeric choices, use the native range input in PortfolioSlider.',
    states: ['Selected', 'Unselected', 'Focused', 'Disabled', 'Reset'],
    checks: 'Expose selection in text and semantics. Test arrow keys for true tabs, radios, and sliders. Keep the slider name, range, value, and 44px hit area available. Preserve focus and the selected filter when results refresh.',
  },
  {
    id: 'forms-and-feedback', title: 'Forms and validation', example: 'form',
    summary: 'Labeled fields, instructions, submission, errors, and recovery.',
    use: 'Group related fields and expose format requirements before submission. A failed submission should keep valid values, identify the affected field, and give the person a way to retry.',
    states: ['Empty', 'Filled', 'Invalid', 'Submitting', 'Complete', 'Retry'],
    checks: 'Keep a persistent label. Associate error text with its field and announce submission status. Avoid reaching a completed state until the change succeeds.',
  },
  {
    id: 'status-and-loading', title: 'Loading, empty states, and feedback', example: 'status',
    summary: 'Skeletons, loader states, status messages, and retry actions.',
    use: 'Distinguish a loading surface from a successful empty result and a failed request. Preserve usable content while a partial refresh is underway.',
    states: ['Idle', 'Loading', 'Empty', 'Success', 'Failure', 'Retry'],
    checks: 'Announce the result once and place the recovery action next to the error. Give animated loaders a still or text equivalent.',
  },
  {
    id: 'navigation', title: 'Navigation bars and wayfinding', example: 'nav',
    summary: 'Primary navigation, chapter rails, breadcrumbs, footers, and back links.',
    use: 'The portfolio desktop bar keeps Parth, Work, and About together, with contact and utilities beside them. The mobile sheet gives access to the same destinations. Keep local topic navigation, chapter controls, and Work filters within their own page structure.',
    states: ['Current page', 'Collapsed', 'Expanded', 'Scrolled', 'Return to prior place'],
    checks: 'Mark the current destination semantically. Check keyboard order, safe-area spacing, and that fixed controls leave the reading content reachable.',
  },
  {
    id: 'overlays', title: 'Menus, popovers, dialogs, and sheets', example: 'dialog',
    summary: 'Temporary surfaces that preserve the parent context.',
    use: 'Choose a menu for a list of actions, a popover for brief context, and a modal or sheet for a task that needs to be finished or dismissed before returning.',
    states: ['Closed', 'Open', 'Selected action', 'Dismissed', 'Focus restored'],
    checks: 'Label the surface and its close action. Support Escape where dismissal is available. A modal must keep focus inside and return it to the opener.',
  },
  {
    id: 'glass-components', title: 'Glassmorphism and surfaces', example: 'glass',
    summary: 'Subtle, standard, strong, and solid treatments for layered UI.',
    use: 'Use translucent material for compact controls that sit above content. Use stronger material to separate important chrome from a busy background and a solid surface for sustained reading.',
    states: ['Subtle', 'Standard', 'Strong', 'Solid fallback', 'Focused or selected'],
    checks: 'Review foreground, border, and focus over the lightest and darkest content. Provide an opaque fallback when blur is unavailable or reduced transparency is requested.',
  },
  {
    id: 'search-and-filters', title: 'Search, filters, and results', example: 'search',
    summary: 'Filter fields, result counts, sorting, and no-match recovery.',
    use: 'Use a descriptive label and report the active scope. Work keeps its view and category filter in the URL. The Process library combines a text search with a stage filter and leaves the result context available when an artifact opens.',
    states: ['Empty query', 'Results', 'No results', 'Cleared', 'Loading or failed lookup'],
    checks: 'Announce count changes without moving focus. Give a clear or reset action and verify long queries and keyboard interaction.',
  },
  {
    id: 'project-cards', title: 'Cards, collections, and previews', example: 'card',
    summary: 'Project cards, thumbnails, featured work, and collection grids.',
    use: 'Give each card a clear title, recognizable image, and one main destination. Use a collection grid or list when the visitor must compare multiple entries.',
    states: ['Rest', 'Hover or focus', 'Featured', 'Media fallback', 'Quick glimpse'],
    checks: 'Keep the title legible before hover. Review image cropping, alt text, focus indication, and interactive targets inside a card.',
  },
  {
    id: 'media-components', title: 'Images, galleries, and lightboxes', example: 'image',
    summary: 'Image frames, captions, screen strips, comparison, and image enlargement.',
    use: 'Keep the media’s reading order and aspect ratio stable. Use a gallery to compare related artifacts, a lightbox when details need more space, and captions for what the artifact proves.',
    states: ['Poster or placeholder', 'Loaded', 'Missing image', 'Enlarged', 'Closed'],
    checks: 'Give informative images useful alt text. Open previews with keyboard or touch, restore focus on close, and leave a caption or alternative if media fails.',
  },
  {
    id: 'media-playback', title: 'Video, audio, and playback', example: 'playback',
    summary: 'Media controls, transcripts, audio opt-in, and playback recovery.',
    use: 'Start evidence films with a poster and a named playback control. Muted collection and motion previews can play within their own motion policy. Offer captions or a written equivalent and retain a fallback when a player or embed is unavailable.',
    states: ['Poster', 'Playing', 'Paused', 'Muted', 'Ended', 'Playback unavailable'],
    checks: 'Keep audio user-initiated. Test controls by keyboard and confirm that paused, muted, and ended states remain distinct.',
  },
  {
    id: 'data-display', title: 'Tables, grids, charts, and timelines', example: 'data',
    summary: 'Comparison tables, structured metadata, metrics, steps, and timelines.',
    use: 'Pick a table for exact comparison and a chart or timeline for a relationship or sequence. Keep labels, units, definitions, and the source near the values.',
    states: ['Default', 'Sorted', 'No records', 'Narrow layout', 'Details open'],
    checks: 'Use real headings for data tables. Preserve the order of labels and values on small screens and give a written summary when a visual carries meaning.',
  },
  {
    id: 'case-studies', title: 'Editorial and case-study blocks', example: 'article',
    summary: 'Opening, overview, reading progress, chapters, credits, and next steps.',
    use: 'Introduce the problem, role, and evidence early. Give the full story a predictable reading structure and keep media, role credits, and supporting decisions near the relevant chapter.',
    states: ['Summary', 'Full story', 'Active chapter', 'End of story', 'Next work'],
    checks: 'Test heading order, reuse of section patterns, length on narrow screens, and predictable chapter navigation.',
  },
  {
    id: 'evidence', title: 'Evidence, citations, and decision records', example: 'evidence',
    summary: 'Source callouts, screen evidence, decision notes, and review links.',
    use: 'Place the source next to the claim. Give records a clear title and status when they represent research, proposals, examples, or shipped work.',
    states: ['Source available', 'Partial evidence', 'Source unavailable', 'Unverified claim'],
    checks: 'A reader should be able to follow the link to the supporting artifact and return without losing the claim or current chapter.',
  },
  {
    id: 'ai-assistants', title: 'AI assistants, chat, and review', example: 'ai',
    summary: 'Ask Parth, workspace chat, citations, response states, and human review.',
    use: 'Ask Parth helps people explore portfolio work. Keep prompts, replies, and supporting project links recognizable and give readers a direct browsing path. A workflow that proposes an external change needs its own review and approval step.',
    states: ['Ready', 'Working', 'Answer with sources', 'Uncertain', 'Error or offline', 'Awaiting explicit review'],
    checks: 'Identify generated and prepared content. Keep sources close, preserve the prompt on error, announce status without repeating every token, and require explicit approval before an external change.',
  },
  {
    id: 'request-access', title: 'Permissions and request access', example: 'access',
    summary: 'Public glimpses, permission states, and recovery or access requests.',
    use: 'Give the public visitor enough context to decide whether to request more. Explain which action is available, and protect confidential material at delivery rather than through a visual gate.',
    states: ['Public glimpse', 'Access not granted', 'Request in progress', 'Review required', 'Approved'],
    checks: 'Avoid public disclosure of restricted records, files, or metadata. Keep a route back to the public content and make request success distinct from actual access.',
  },
  {
    id: 'motion-and-transitions', title: 'Motion, transitions, and reveal', example: 'motion',
    summary: 'Entrances, scrolling cues, motion feedback, and still fallbacks.',
    use: 'Show the relationship between before and after. Keep interactions responsive and avoid using movement as a requirement for reading or activating a control.',
    states: ['Initial', 'Animating', 'Complete', 'Paused', 'Reduced motion', 'Offscreen'],
    checks: 'Respect reduced motion and hidden tabs. Provide a pause or still alternative when motion carries meaning. Keep focus and the final state visible.',
  },
  {
    id: 'interactive-demos', title: 'Interactive demos, 3D, and physical inputs', example: 'interactive',
    summary: 'Bounded simulations, wearable previews, spatial models, and prototypes.',
    use: 'Expose the smallest interaction that demonstrates the idea. Label a simulation and its controls and keep an ordinary image or text explanation available.',
    states: ['Preview', 'Loaded', 'Changed', 'Reset', 'Unsupported', 'Paused offscreen'],
    checks: 'Test keyboard alternatives to dragging, explicit microphone or camera opt-in where needed, reset behavior, and no continuous work while the demo is offscreen.',
  },
  {
    id: 'editor-and-canvas', title: 'Editors, toolbars, and canvas chrome', example: 'canvas',
    summary: 'Rulers, zoom, tool selection, properties, modes, and editor feedback.',
    use: 'Keep the selected tool, object, and mode visible. Pair canvas gestures with controls or shortcuts and leave the current selection intelligible when the properties panel changes.',
    states: ['Tool inactive', 'Selected', 'Editing', 'Empty canvas', 'Undo or reset', 'Zoom changed'],
    checks: 'Do not intercept typing in editable fields. Provide a keyboard path for essential operations and confirm tools remain understandable outside the canvas.',
  },
  {
    id: 'layout-and-shells', title: 'Shells, panels, and responsive layout', example: 'layout',
    summary: 'Page shells, sidebars, docked panels, split views, and responsive regions.',
    use: 'Define the reading order before arranging columns. Use a docked panel when the surrounding context is still needed and a separate surface when the task takes over the viewport.',
    states: ['Wide', 'Narrow', 'Panel open', 'Panel collapsed', 'Panel moved'],
    checks: 'Preserve a predictable focus order at every width, keep active controls out of overlapping fixed layers, and verify usable reflow with enlarged text.',
  },
  {
    id: 'typographic-components', title: 'Headings, labels, quotes, and captions', example: 'type',
    summary: 'Editorial hierarchy and the supporting text around an artifact.',
    use: 'Give headings a meaningful level and keep short labels close to their controls or surfaces. Use quotes for attributed passages and captions to identify evidence.',
    states: ['Display heading', 'Section heading', 'Label', 'Caption', 'Quote', 'Long or localized text'],
    checks: 'Check hierarchy without visual presentation. Verify wrapping, text scaling, contrast, and that metadata stays connected to the correct object.',
  },
  {
    id: 'theme-and-settings', title: 'Theme and preferences', example: 'theme',
    summary: 'Appearance controls, optional tools, analytics preferences, and persistent choices.',
    use: 'The portfolio initializes light or dark from the saved choice or the system preference and exposes a binary toggle. The standalone web starter also offers System as an explicit choice. Apply appearance changes without losing the current place or interaction state.',
    states: ['System', 'Light', 'Dark', 'User override', 'Storage unavailable'],
    checks: 'Name the selected preference and keep changes reversible. Test text, controls, focus, media, and translucent surfaces in each appearance. Keep optional analytics preference changes accessible after the initial choice.',
  },
]

// Source locations are references. Import only the components required by a live example.
export const familySources: Record<string, string[]> = Object.fromEntries(Object.entries({
  'pointer-and-cursors': 'CollaboratorCursor PointerCursorGlyph',
  'icons-and-arrows': 'BrandIcon BackToTop',
  buttons: '',
  selection: 'FigmaSelect PortfolioSlider case-study/StudyExplorer',
  'forms-and-feedback': 'DrawingPad',
  'status-and-loading': 'PageLoader PixelLoaderVisual ExperienceBoundary anatomy-stories/DeferredStory case-study/DeferredCodeBlockStudy case-study/DeferredMoniac case-study/DeferredObjectStudy',
  navigation: 'Nav Footer FooterContent case-study/BottomNav case-study/NextProject case-study/ReadingProgress',
  overlays: 'CompactSheet FigmaContextMenu PocketArcadeLauncher studio/StudioMenuBar',
  'glass-components': 'FigmaChrome FigmaHUD',
  'search-and-filters': '',
  'project-cards': 'CategoryHero CategoryHeroArtifact ClientsMarquee CoverArtwork CoverPreview FlagshipProjectShowcase ProjectCard TiltCard',
  'media-components': 'AsciiHeroImage Lightbox case-study/CsBeforeAfter case-study/CsImage case-study/CsScreenExplorer case-study/CsScreenStrip case-study/CaseStudySlides case-study/CsReportReader BookViewer',
  'media-playback': 'AmbientAudio ExternalVideo case-study/CsMediaSpotlight MeetingTimeline',
  'data-display': 'AnimatedCounter ClockTrio case-study/CsArchDiagram case-study/CsCompareTable case-study/CsFeatureGrid case-study/CsFlowDiagram case-study/CsInfoGrid case-study/CsNumList case-study/CsProcessFlow case-study/CsStatGrid case-study/CsSteps case-study/CsTimeline',
  'case-studies': 'ArtTownArchive ParthDoesSection PlaybookSection ResearchImpactSection case-study/CsBody case-study/CsCredits case-study/CsExpandPreview case-study/CsSection case-study/CsThanks case-study/PracticeEntry case-study/ProjectHeader case-study/ProjectOverview case-study/ProjectQuickSummary',
  evidence: 'case-study/DecisionNote case-study/ProjectRecord case-study/RelatedProjectEvidence case-study/TransfiSlideStory case-study/StageDetails',
  'ai-assistants': 'agent/AgentCharacter agent/AgentChat agent/PortfolioAgent agent/PresentationBar workspace/PortfolioChat',
  'request-access': 'NdaGate case-study/NdaProcess case-study/NdaPublicStory TrustTierDemo',
  'motion-and-transitions': 'EdgeFloats PixelTransition PortalReveal Reveal SuperwhiteHighlight TextReveal',
  'interactive-demos': `BinaryFlower BlackHoleInteractives BlockCodingDemo CategoryAsciiArtifact CategoryObject3D CryptoCoinOrbit3D
    CryptoDesignSignature CryptoHeroCoins EnigmaInteractive FintechCoinOrbit3D FintechHeroCoins GenerativeCanvas GlanceableDemo
    GlasslyDemo HandTracker HeroObjects3D HeroScene LightingSlider MoniacHydraulic MoniacSimulator PlaybookTopicObject PocketArcade
    RouteDemo SaltSimulation ShuffleInteractive SpacetimeFabricScene StageRotation
    anatomy-stories/HarpStory anatomy-stories/InstrumentStory anatomy-stories/MechanismStory anatomy-stories/StageStory
    case-study/CodeBlockStudy case-study/JugalbandiMechanismStudy case-study/RaahiServiceStudy case-study/ScenicStudy
    case-study/ScenicViewport case-study/StageAnatomy case-study/StageWorkshop jugalbandi-anatomy/HexaPlayingSurface
    jugalbandi-anatomy/JugalbandiAnatomy jugalbandi-anatomy/JugalbandiDuet omakase/OmakaseArcade
    physical-worlds/OriginalExperiment physical-worlds/PhysicalWorld physical-worlds/RoomScene prototypes/MentraSourcePrototype
    prototypes/OriginalInterfaceExperience prototypes/ProductPrototypes prototypes/ValidationExercise shuffle/ShuffleScene`,
  'editor-and-canvas': 'FigmaGrid FigmaRuler FigmaZoom GlyphEditor GlyphPlayground PixelPainting ToolsCanvas studio/StudioCanvas studio/StudioProperties studio/StudioStatusBar studio/StudioToolbar',
  'layout-and-shells': 'RootLayout workspace/ExperienceChatLayout',
  'typographic-components': 'FigmaFrameLabel TextHighlight case-study/CsCallout case-study/CsPullquote',
  'theme-and-settings': 'ThemeToggle SiteInteractionTools PortfolioAnalytics',
}).map(([family, sources]) => [family, sources.trim().split(/\s+/).filter(Boolean).map(source => `src/components/${source}.tsx`)]))

export const familyStyles: Record<string, string[]> = {
  'icons-and-arrows': ['src/styles/base.css'],
  buttons: ['src/styles/base.css', 'src/styles/tokens.css'],
  selection: ['src/styles/ios-controls.css', 'src/styles/portfolio-slider.css'],
  navigation: ['src/styles/nav.css'],
  'glass-components': ['src/styles/base.css', 'src/styles/tokens.css'],
  'search-and-filters': ['src/pages/WorkPage.tsx', 'src/pages/ProcessLibraryPage.tsx', 'src/styles/work-page.css'],
}

export type ComponentEntry = {
  id: string
  family: string
  name: string
  path: string
  purpose: string
}

export const componentEntries = componentCatalog.flatMap(family =>
  (familySources[family.id] || []).map(path => {
    const name = path.split('/').pop()!.replace(/\.tsx$/, '')
    return {
      id: `component-${name.toLowerCase()}`,
      family: family.id,
      name,
      path,
      purpose: componentPurposes[name],
    }
  }),
).sort((a, b) => a.name.localeCompare(b.name))

export const componentReferencePath = '/guidelines/components.md'

export function componentReference() {
  return [
    '# Component reference',
    '',
    'Use these families with the [Project Design Standard](https://designwhich.works/guidelines/standard.md). Each topic includes a usage rule, relevant states, a review check, and the implementation references available in the portfolio.',
    '',
    ...componentCatalog.flatMap(family => [
      `## ${family.title}`, '',
      family.summary, '',
      `[Open the example](https://designwhich.works/guidelines/#guidelines/${family.id}/preview)`, '',
      family.use, '',
      ...family.states.map(state => `- ${state}`), '',
      family.checks, '',
      ...componentEntries.filter(entry => entry.family === family.id).map(entry =>
        `- [${entry.name}](https://designwhich.works/guidelines/#guidelines/${family.id}/${entry.id}) · ${entry.purpose} [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/${entry.path})`),
      ...(familyStyles[family.id] || []).map(path =>
        `- [${path}](https://github.com/Parthawe/Portfolio.github.io/blob/main/${path})`),
      '',
    ]),
  ].join('\n')
}
