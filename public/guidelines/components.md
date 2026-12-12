# Component reference

Use these families with the [Project Design Standard](https://designwhich.works/guidelines/standard.md). Each topic includes a usage rule, relevant states, a review check, and the implementation references available in the portfolio.

## Pointers and cursors

Native cursors, collaborator pointers, and the portfolio guide cursor.

[Open the example](https://designwhich.works/guidelines/#guidelines/pointer-and-cursors/preview)

Let the native cursor communicate the target. An optional guide or collaborator pointer can annotate the page while leaving pointer hit-testing and keyboard navigation intact.

- Native pointer
- Guide idle or speaking
- Pointer over a control
- Guide hidden on touch or reduced motion

Check that the guide never covers a control or intercepts input. Give keyboard and touch users a visible control for opening the same help.

- [CollaboratorCursor](https://designwhich.works/guidelines/#guidelines/pointer-and-cursors/component-collaboratorcursor) · Uses a labeled portfolio guide pointer to annotate selected content or open the guide. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CollaboratorCursor.tsx)
- [PointerCursorGlyph](https://designwhich.works/guidelines/#guidelines/pointer-and-cursors/component-pointercursorglyph) · Draws the labeled guide’s pointer shape as a decorative graphic. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PointerCursorGlyph.tsx)

## Icons and arrows

Directional symbols, chevrons, close icons, and brand marks.

[Open the example](https://designwhich.works/guidelines/#guidelines/icons-and-arrows/preview)

Use an arrow for travel, a chevron for disclosure, and a cross for dismissal. Pair an unfamiliar symbol with a label. Reserve identity marks for the product or brand they represent.

- Go back
- Go forward
- Open external destination
- Expand or collapse
- Close

Give icon-only controls an action name. Hide decorative graphics from assistive technology. Mirror logical direction in right-to-left layouts where appropriate.

- [BackToTop](https://designwhich.works/guidelines/#guidelines/icons-and-arrows/component-backtotop) · Returns the reader to the top after they have moved into a long page. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BackToTop.tsx)
- [BrandIcon](https://designwhich.works/guidelines/#guidelines/icons-and-arrows/component-brandicon) · Displays a known brand mark beside the associated tool, service, or link. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BrandIcon.tsx)
- [src/styles/base.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/base.css)

## Buttons and links

Primary, secondary, quiet, destructive, and directional actions.

[Open the example](https://designwhich.works/guidelines/#guidelines/buttons/preview)

Use a button to change state and a link to go somewhere. Establish one primary action per decision. Put destructive confirmation at the point where the consequence becomes clear.

- Rest
- Hover
- Focus
- Pressed
- Busy
- Unavailable

Check keyboard activation and visible focus. Give unavailable actions a reason when someone needs it to proceed. Preserve enough text to explain what the action changes.

- [src/styles/base.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/base.css)
- [src/styles/tokens.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/tokens.css)

## Tabs, toggles, and sliders

Single choices, independent settings, filters, and numeric ranges.

[Open the example](https://designwhich.works/guidelines/#guidelines/selection/preview)

Use tabs for in-place panels, radio buttons for one choice, and a switch or checkbox for an independent setting. Use links for views with their own URLs, as Work does. For numeric choices, use the native range input in PortfolioSlider.

- Selected
- Unselected
- Focused
- Disabled
- Reset

Expose selection in text and semantics. Test arrow keys for true tabs, radios, and sliders. Keep the slider name, range, value, and 44px hit area available. Preserve focus and the selected filter when results refresh.

- [FigmaSelect](https://designwhich.works/guidelines/#guidelines/selection/component-figmaselect) · Draws a selection outline and handles around the associated control or visual. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaSelect.tsx)
- [PortfolioSlider](https://designwhich.works/guidelines/#guidelines/selection/component-portfolioslider) · Uses a native range input with the portfolio’s shared track, glass thumb, and accessible value controls. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PortfolioSlider.tsx)
- [StudyExplorer](https://designwhich.works/guidelines/#guidelines/selection/component-studyexplorer) · Switches between related pieces of evidence with one selected view. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StudyExplorer.tsx)
- [src/styles/ios-controls.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/ios-controls.css)
- [src/styles/portfolio-slider.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/portfolio-slider.css)

## Forms and validation

Labeled fields, instructions, submission, errors, and recovery.

[Open the example](https://designwhich.works/guidelines/#guidelines/forms-and-feedback/preview)

Group related fields and expose format requirements before submission. A failed submission should keep valid values, identify the affected field, and give the person a way to retry.

- Empty
- Filled
- Invalid
- Submitting
- Complete
- Retry

Keep a persistent label. Associate error text with its field and announce submission status. Avoid reaching a completed state until the change succeeds.

- [DrawingPad](https://designwhich.works/guidelines/#guidelines/forms-and-feedback/component-drawingpad) · Lets visitors draw on a canvas and manage the resulting strokes. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/DrawingPad.tsx)

## Loading, empty states, and feedback

Skeletons, loader states, status messages, and retry actions.

[Open the example](https://designwhich.works/guidelines/#guidelines/status-and-loading/preview)

Distinguish a loading surface from a successful empty result and a failed request. Preserve usable content while a partial refresh is underway.

- Idle
- Loading
- Empty
- Success
- Failure
- Retry

Announce the result once and place the recovery action next to the error. Give animated loaders a still or text equivalent.

- [DeferredCodeBlockStudy](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-deferredcodeblockstudy) · Loads the heavier code study only when its evidence is requested. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DeferredCodeBlockStudy.tsx)
- [DeferredMoniac](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-deferredmoniac) · Keeps the MONIAC simulator out of the initial reading path until requested. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DeferredMoniac.tsx)
- [DeferredObjectStudy](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-deferredobjectstudy) · Delays loading of the interactive object behind its accessible study entry. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DeferredObjectStudy.tsx)
- [DeferredStory](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-deferredstory) · Delays loading a larger story module until the reader needs it. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/DeferredStory.tsx)
- [ExperienceBoundary](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-experienceboundary) · Isolates an experience failure and provides a contained fallback. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ExperienceBoundary.tsx)
- [PageLoader](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-pageloader) · Shows route-loading feedback while the page becomes ready. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PageLoader.tsx)
- [PixelLoaderVisual](https://designwhich.works/guidelines/#guidelines/status-and-loading/component-pixelloadervisual) · Provides the pixel-based visual used by the loading state. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PixelLoaderVisual.tsx)

## Navigation bars and wayfinding

Primary navigation, chapter rails, breadcrumbs, footers, and back links.

[Open the example](https://designwhich.works/guidelines/#guidelines/navigation/preview)

The portfolio desktop bar keeps Parth, Work, and About together, with contact and utilities beside them. The mobile sheet gives access to the same destinations. Keep local topic navigation, chapter controls, and Work filters within their own page structure.

- Current page
- Collapsed
- Expanded
- Scrolled
- Return to prior place

Mark the current destination semantically. Check keyboard order, safe-area spacing, and that fixed controls leave the reading content reachable.

- [BottomNav](https://designwhich.works/guidelines/#guidelines/navigation/component-bottomnav) · Keeps the current chapter and nearby case-study destinations reachable while reading. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/BottomNav.tsx)
- [Footer](https://designwhich.works/guidelines/#guidelines/navigation/component-footer) · Provides the portfolio footer container and shared end-of-page navigation. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Footer.tsx)
- [FooterContent](https://designwhich.works/guidelines/#guidelines/navigation/component-footercontent) · Renders the portfolio links, contact details, and footer actions. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FooterContent.tsx)
- [Nav](https://designwhich.works/guidelines/#guidelines/navigation/component-nav) · Provides the shared portfolio navbar, appearance controls, skip link, and mobile menu. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Nav.tsx)
- [NextProject](https://designwhich.works/guidelines/#guidelines/navigation/component-nextproject) · Offers a clear next portfolio destination at the end of a case study. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/NextProject.tsx)
- [ReadingProgress](https://designwhich.works/guidelines/#guidelines/navigation/component-readingprogress) · Signals the reader’s position in a longer case study. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ReadingProgress.tsx)
- [src/styles/nav.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/nav.css)

## Menus, popovers, dialogs, and sheets

Temporary surfaces that preserve the parent context.

[Open the example](https://designwhich.works/guidelines/#guidelines/overlays/preview)

Choose a menu for a list of actions, a popover for brief context, and a modal or sheet for a task that needs to be finished or dismissed before returning.

- Closed
- Open
- Selected action
- Dismissed
- Focus restored

Label the surface and its close action. Support Escape where dismissal is available. A modal must keep focus inside and return it to the opener.

- [CompactSheet](https://designwhich.works/guidelines/#guidelines/overlays/component-compactsheet) · Presents a compact modal surface and restores focus to the originating control on dismissal. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CompactSheet.tsx)
- [FigmaContextMenu](https://designwhich.works/guidelines/#guidelines/overlays/component-figmacontextmenu) · Offers contextual actions tied to the current canvas or object. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaContextMenu.tsx)
- [PocketArcadeLauncher](https://designwhich.works/guidelines/#guidelines/overlays/component-pocketarcadelauncher) · Opens the pocket arcade from its portfolio entry point. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PocketArcadeLauncher.tsx)
- [StudioMenuBar](https://designwhich.works/guidelines/#guidelines/overlays/component-studiomenubar) · Groups studio commands into a menu bar with contextual choices. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioMenuBar.tsx)

## Glassmorphism and surfaces

Subtle, standard, strong, and solid treatments for layered UI.

[Open the example](https://designwhich.works/guidelines/#guidelines/glass-components/preview)

Use translucent material for compact controls that sit above content. Use stronger material to separate important chrome from a busy background and a solid surface for sustained reading.

- Subtle
- Standard
- Strong
- Solid fallback
- Focused or selected

Review foreground, border, and focus over the lightest and darkest content. Provide an opaque fallback when blur is unavailable or reduced transparency is requested.

- [FigmaChrome](https://designwhich.works/guidelines/#guidelines/glass-components/component-figmachrome) · Provides the portfolio’s optional editor-like navigation and canvas chrome. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaChrome.tsx)
- [FigmaHUD](https://designwhich.works/guidelines/#guidelines/glass-components/component-figmahud) · Displays editor-style canvas status and controls in an overlay. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaHUD.tsx)
- [src/styles/base.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/base.css)
- [src/styles/tokens.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/tokens.css)

## Search, filters, and results

Filter fields, result counts, sorting, and no-match recovery.

[Open the example](https://designwhich.works/guidelines/#guidelines/search-and-filters/preview)

Use a descriptive label and report the active scope. Work keeps its view and category filter in the URL. The Process library combines a text search with a stage filter and leaves the result context available when an artifact opens.

- Empty query
- Results
- No results
- Cleared
- Loading or failed lookup

Announce count changes without moving focus. Give a clear or reset action and verify long queries and keyboard interaction.

- [src/pages/WorkPage.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/pages/WorkPage.tsx)
- [src/pages/ProcessLibraryPage.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/pages/ProcessLibraryPage.tsx)
- [src/styles/work-page.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/work-page.css)

## Cards, collections, and previews

Project cards, thumbnails, featured work, and collection grids.

[Open the example](https://designwhich.works/guidelines/#guidelines/project-cards/preview)

Give each card a clear title, recognizable image, and one main destination. Use a collection grid or list when the visitor must compare multiple entries.

- Rest
- Hover or focus
- Featured
- Media fallback
- Quick glimpse

Keep the title legible before hover. Review image cropping, alt text, focus indication, and interactive targets inside a card.

- [CategoryHero](https://designwhich.works/guidelines/#guidelines/project-cards/component-categoryhero) · Introduces a project category with its heading, summary, and featured visual. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryHero.tsx)
- [CategoryHeroArtifact](https://designwhich.works/guidelines/#guidelines/project-cards/component-categoryheroartifact) · Selects and displays the visual artifact associated with a category introduction. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryHeroArtifact.tsx)
- [ClientsMarquee](https://designwhich.works/guidelines/#guidelines/project-cards/component-clientsmarquee) · Presents a running strip of credited names and logos. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ClientsMarquee.tsx)
- [CoverArtwork](https://designwhich.works/guidelines/#guidelines/project-cards/component-coverartwork) · Applies shared framing and image handling to a project cover. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CoverArtwork.tsx)
- [CoverPreview](https://designwhich.works/guidelines/#guidelines/project-cards/component-coverpreview) · Shows the project media preview associated with a cover. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CoverPreview.tsx)
- [FlagshipProjectShowcase](https://designwhich.works/guidelines/#guidelines/project-cards/component-flagshipprojectshowcase) · Groups selected flagship projects and their evidence in a featured collection. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FlagshipProjectShowcase.tsx)
- [ProjectCard](https://designwhich.works/guidelines/#guidelines/project-cards/component-projectcard) · Pairs the project title, cover, and context with its primary destination. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ProjectCard.tsx)
- [TiltCard](https://designwhich.works/guidelines/#guidelines/project-cards/component-tiltcard) · Applies pointer-driven tilt to a contained card surface. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TiltCard.tsx)

## Images, galleries, and lightboxes

Image frames, captions, screen strips, comparison, and image enlargement.

[Open the example](https://designwhich.works/guidelines/#guidelines/media-components/preview)

Keep the media’s reading order and aspect ratio stable. Use a gallery to compare related artifacts, a lightbox when details need more space, and captions for what the artifact proves.

- Poster or placeholder
- Loaded
- Missing image
- Enlarged
- Closed

Give informative images useful alt text. Open previews with keyboard or touch, restore focus on close, and leave a caption or alternative if media fails.

- [AsciiHeroImage](https://designwhich.works/guidelines/#guidelines/media-components/component-asciiheroimage) · Shows a framed ASCII image as a lighter alternative to a live scene. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/AsciiHeroImage.tsx)
- [BookViewer](https://designwhich.works/guidelines/#guidelines/media-components/component-bookviewer) · Presents a publication as browsable pages with reading controls. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BookViewer.tsx)
- [CaseStudySlides](https://designwhich.works/guidelines/#guidelines/media-components/component-casestudyslides) · Presents a case-study slide sequence with accessible paging controls. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CaseStudySlides.tsx)
- [CsBeforeAfter](https://designwhich.works/guidelines/#guidelines/media-components/component-csbeforeafter) · Frames two states side by side for direct comparison. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsBeforeAfter.tsx)
- [CsImage](https://designwhich.works/guidelines/#guidelines/media-components/component-csimage) · Frames an informative case-study image with its caption and enlargement affordance. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsImage.tsx)
- [CsReportReader](https://designwhich.works/guidelines/#guidelines/media-components/component-csreportreader) · Lets a reader browse published report excerpts and reach the source artifact. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsReportReader.tsx)
- [CsScreenExplorer](https://designwhich.works/guidelines/#guidelines/media-components/component-csscreenexplorer) · Lets a reader inspect individual interface screens and their explanations. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsScreenExplorer.tsx)
- [CsScreenStrip](https://designwhich.works/guidelines/#guidelines/media-components/component-csscreenstrip) · Groups a related sequence of screens for side-by-side reading. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsScreenStrip.tsx)
- [Lightbox](https://designwhich.works/guidelines/#guidelines/media-components/component-lightbox) · Enlarges an informative image and returns focus to that image on dismissal. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Lightbox.tsx)

## Video, audio, and playback

Media controls, transcripts, audio opt-in, and playback recovery.

[Open the example](https://designwhich.works/guidelines/#guidelines/media-playback/preview)

Start evidence films with a poster and a named playback control. Muted collection and motion previews can play within their own motion policy. Offer captions or a written equivalent and retain a fallback when a player or embed is unavailable.

- Poster
- Playing
- Paused
- Muted
- Ended
- Playback unavailable

Keep audio user-initiated. Test controls by keyboard and confirm that paused, muted, and ended states remain distinct.

- [AmbientAudio](https://designwhich.works/guidelines/#guidelines/media-playback/component-ambientaudio) · Controls the site soundscape with a mute toggle and current playback status. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/AmbientAudio.tsx)
- [CsMediaSpotlight](https://designwhich.works/guidelines/#guidelines/media-playback/component-csmediaspotlight) · Brings a substantial image, clip, or interactive exhibit into the story. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsMediaSpotlight.tsx)
- [ExternalVideo](https://designwhich.works/guidelines/#guidelines/media-playback/component-externalvideo) · Wraps remote playback and its loading or unavailable states. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ExternalVideo.tsx)
- [MeetingTimeline](https://designwhich.works/guidelines/#guidelines/media-playback/component-meetingtimeline) · Lets someone seek a prepared meeting replay and inspect cited actions. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/MeetingTimeline.tsx)

## Tables, grids, charts, and timelines

Comparison tables, structured metadata, metrics, steps, and timelines.

[Open the example](https://designwhich.works/guidelines/#guidelines/data-display/preview)

Pick a table for exact comparison and a chart or timeline for a relationship or sequence. Keep labels, units, definitions, and the source near the values.

- Default
- Sorted
- No records
- Narrow layout
- Details open

Use real headings for data tables. Preserve the order of labels and values on small screens and give a written summary when a visual carries meaning.

- [AnimatedCounter](https://designwhich.works/guidelines/#guidelines/data-display/component-animatedcounter) · Reveals a numeric value with an animation while keeping the final number available as text. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/AnimatedCounter.tsx)
- [ClockTrio](https://designwhich.works/guidelines/#guidelines/data-display/component-clocktrio) · Groups parallel clock readings so their time zones can be compared. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ClockTrio.tsx)
- [CsArchDiagram](https://designwhich.works/guidelines/#guidelines/data-display/component-csarchdiagram) · Shows how system parts are organized and connected. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsArchDiagram.tsx)
- [CsCompareTable](https://designwhich.works/guidelines/#guidelines/data-display/component-cscomparetable) · Aligns comparable options and criteria in a labeled table. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsCompareTable.tsx)
- [CsFeatureGrid](https://designwhich.works/guidelines/#guidelines/data-display/component-csfeaturegrid) · Groups related product features into comparable blocks. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsFeatureGrid.tsx)
- [CsFlowDiagram](https://designwhich.works/guidelines/#guidelines/data-display/component-csflowdiagram) · Traces the sequence and branching of an interaction or service. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsFlowDiagram.tsx)
- [CsInfoGrid](https://designwhich.works/guidelines/#guidelines/data-display/component-csinfogrid) · Groups labeled project metadata for quick scanning. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsInfoGrid.tsx)
- [CsNumList](https://designwhich.works/guidelines/#guidelines/data-display/component-csnumlist) · Presents a sequence whose order is important to understanding the content. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsNumList.tsx)
- [CsProcessFlow](https://designwhich.works/guidelines/#guidelines/data-display/component-csprocessflow) · Shows the order and relationship of process steps. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsProcessFlow.tsx)
- [CsStatGrid](https://designwhich.works/guidelines/#guidelines/data-display/component-csstatgrid) · Displays a group of clearly labeled measures or outcomes. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsStatGrid.tsx)
- [CsSteps](https://designwhich.works/guidelines/#guidelines/data-display/component-cssteps) · Breaks an interaction into discrete named steps. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsSteps.tsx)
- [CsTimeline](https://designwhich.works/guidelines/#guidelines/data-display/component-cstimeline) · Places milestones or actions on a readable chronological sequence. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsTimeline.tsx)

## Editorial and case-study blocks

Opening, overview, reading progress, chapters, credits, and next steps.

[Open the example](https://designwhich.works/guidelines/#guidelines/case-studies/preview)

Introduce the problem, role, and evidence early. Give the full story a predictable reading structure and keep media, role credits, and supporting decisions near the relevant chapter.

- Summary
- Full story
- Active chapter
- End of story
- Next work

Test heading order, reuse of section patterns, length on narrow screens, and predictable chapter navigation.

- [ArtTownArchive](https://designwhich.works/guidelines/#guidelines/case-studies/component-arttownarchive) · Presents the published ArtTown artifacts as a browsable archive. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ArtTownArchive.tsx)
- [CsBody](https://designwhich.works/guidelines/#guidelines/case-studies/component-csbody) · Provides a consistent reading width and typography for case-study prose. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsBody.tsx)
- [CsCredits](https://designwhich.works/guidelines/#guidelines/case-studies/component-cscredits) · Attributes project roles and collaborators close to the work. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsCredits.tsx)
- [CsExpandPreview](https://designwhich.works/guidelines/#guidelines/case-studies/component-csexpandpreview) · Shows a visible story preview and an explicit action to open the full section. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsExpandPreview.tsx)
- [CsSection](https://designwhich.works/guidelines/#guidelines/case-studies/component-cssection) · Sets the heading and reading rhythm for a case-study section. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsSection.tsx)
- [CsThanks](https://designwhich.works/guidelines/#guidelines/case-studies/component-csthanks) · Renders the case study’s acknowledgments and closing credits. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsThanks.tsx)
- [ParthDoesSection](https://designwhich.works/guidelines/#guidelines/case-studies/component-parthdoessection) · Introduces the portfolio disciplines through a shared editorial section. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ParthDoesSection.tsx)
- [PlaybookSection](https://designwhich.works/guidelines/#guidelines/case-studies/component-playbooksection) · Presents the design playbook or introduces readers to its principles. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PlaybookSection.tsx)
- [PracticeEntry](https://designwhich.works/guidelines/#guidelines/case-studies/component-practiceentry) · Presents a compact archive entry describing a practice project. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/PracticeEntry.tsx)
- [ProjectHeader](https://designwhich.works/guidelines/#guidelines/case-studies/component-projectheader) · Frames the case-study title, identity, introductory visuals, and primary action. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectHeader.tsx)
- [ProjectOverview](https://designwhich.works/guidelines/#guidelines/case-studies/component-projectoverview) · Places the problem, role, team, and timeline near the case-study opening. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectOverview.tsx)
- [ProjectQuickSummary](https://designwhich.works/guidelines/#guidelines/case-studies/component-projectquicksummary) · Provides a short path through the evidence and essential project decisions. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectQuickSummary.tsx)
- [ResearchImpactSection](https://designwhich.works/guidelines/#guidelines/case-studies/component-researchimpactsection) · Connects the research method, findings, and resulting decisions in an editorial block. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ResearchImpactSection.tsx)

## Evidence, citations, and decision records

Source callouts, screen evidence, decision notes, and review links.

[Open the example](https://designwhich.works/guidelines/#guidelines/evidence/preview)

Place the source next to the claim. Give records a clear title and status when they represent research, proposals, examples, or shipped work.

- Source available
- Partial evidence
- Source unavailable
- Unverified claim

A reader should be able to follow the link to the supporting artifact and return without losing the claim or current chapter.

- [DecisionNote](https://designwhich.works/guidelines/#guidelines/evidence/component-decisionnote) · Documents a decision, its alternatives, and the reasoning or evidence behind it. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DecisionNote.tsx)
- [ProjectRecord](https://designwhich.works/guidelines/#guidelines/evidence/component-projectrecord) · Groups a project artifact with its context, status, and supporting evidence. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectRecord.tsx)
- [RelatedProjectEvidence](https://designwhich.works/guidelines/#guidelines/evidence/component-relatedprojectevidence) · Links a related artifact or study from the decision it supports. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/RelatedProjectEvidence.tsx)
- [StageDetails](https://designwhich.works/guidelines/#guidelines/evidence/component-stagedetails) · Documents the stage components and their supporting images or measurements. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StageDetails.tsx)
- [TransfiSlideStory](https://designwhich.works/guidelines/#guidelines/evidence/component-transfislidestory) · Organizes the public TransFi checkout slides and decision annotations. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/TransfiSlideStory.tsx)

## AI assistants, chat, and review

Ask Parth, workspace chat, citations, response states, and human review.

[Open the example](https://designwhich.works/guidelines/#guidelines/ai-assistants/preview)

Ask Parth helps people explore portfolio work. Keep prompts, replies, and supporting project links recognizable and give readers a direct browsing path. A workflow that proposes an external change needs its own review and approval step.

- Ready
- Working
- Answer with sources
- Uncertain
- Error or offline
- Awaiting explicit review

Identify generated and prepared content. Keep sources close, preserve the prompt on error, announce status without repeating every token, and require explicit approval before an external change.

- [AgentCharacter](https://designwhich.works/guidelines/#guidelines/ai-assistants/component-agentcharacter) · Presents the visual identity and state of the portfolio assistant. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/AgentCharacter.tsx)
- [AgentChat](https://designwhich.works/guidelines/#guidelines/ai-assistants/component-agentchat) · Handles the assistant conversation, response states, and voice controls. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/AgentChat.tsx)
- [PortfolioAgent](https://designwhich.works/guidelines/#guidelines/ai-assistants/component-portfolioagent) · Connects the portfolio assistant’s surfaces and interactions. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/PortfolioAgent.tsx)
- [PortfolioChat](https://designwhich.works/guidelines/#guidelines/ai-assistants/component-portfoliochat) · Offers the Ask Parth conversation, response evidence, and panel positioning. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/workspace/PortfolioChat.tsx)
- [PresentationBar](https://designwhich.works/guidelines/#guidelines/ai-assistants/component-presentationbar) · Keeps presentation progress and tour actions available during an assistant-led tour. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/PresentationBar.tsx)

## Permissions and request access

Public glimpses, permission states, and recovery or access requests.

[Open the example](https://designwhich.works/guidelines/#guidelines/request-access/preview)

Give the public visitor enough context to decide whether to request more. Explain which action is available, and protect confidential material at delivery rather than through a visual gate.

- Public glimpse
- Access not granted
- Request in progress
- Review required
- Approved

Avoid public disclosure of restricted records, files, or metadata. Keep a route back to the public content and make request success distinct from actual access.

- [NdaGate](https://designwhich.works/guidelines/#guidelines/request-access/component-ndagate) · Provides the portfolio’s request-access and reviewer UI beside a public glimpse. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/NdaGate.tsx)
- [NdaProcess](https://designwhich.works/guidelines/#guidelines/request-access/component-ndaprocess) · Presents the public-facing account of a project with request-access materials. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/NdaProcess.tsx)
- [NdaPublicStory](https://designwhich.works/guidelines/#guidelines/request-access/component-ndapublicstory) · Supplies the approved summary and evidence available to any visitor. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/NdaPublicStory.tsx)
- [TrustTierDemo](https://designwhich.works/guidelines/#guidelines/request-access/component-trusttierdemo) · Demonstrates how trust and access states change the information shown to a visitor. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TrustTierDemo.tsx)

## Motion, transitions, and reveal

Entrances, scrolling cues, motion feedback, and still fallbacks.

[Open the example](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/preview)

Show the relationship between before and after. Keep interactions responsive and avoid using movement as a requirement for reading or activating a control.

- Initial
- Animating
- Complete
- Paused
- Reduced motion
- Offscreen

Respect reduced motion and hidden tabs. Provide a pause or still alternative when motion carries meaning. Keep focus and the final state visible.

- [EdgeFloats](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/component-edgefloats) · Places decorative elements along the edges of the experience. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/EdgeFloats.tsx)
- [PixelTransition](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/component-pixeltransition) · Builds pixel-based feedback between presentation states. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PixelTransition.tsx)
- [PortalReveal](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/component-portalreveal) · Reveals a scene or presentation layer through a portal treatment. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PortalReveal.tsx)
- [Reveal](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/component-reveal) · Coordinates a staged reveal for content entering the reading area. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Reveal.tsx)
- [SuperwhiteHighlight](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/component-superwhitehighlight) · Applies a motion-led highlight treatment to portfolio content. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SuperwhiteHighlight.tsx)
- [TextReveal](https://designwhich.works/guidelines/#guidelines/motion-and-transitions/component-textreveal) · Introduces text through a staged visual reveal. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TextReveal.tsx)

## Interactive demos, 3D, and physical inputs

Bounded simulations, wearable previews, spatial models, and prototypes.

[Open the example](https://designwhich.works/guidelines/#guidelines/interactive-demos/preview)

Expose the smallest interaction that demonstrates the idea. Label a simulation and its controls and keep an ordinary image or text explanation available.

- Preview
- Loaded
- Changed
- Reset
- Unsupported
- Paused offscreen

Test keyboard alternatives to dragging, explicit microphone or camera opt-in where needed, reset behavior, and no continuous work while the demo is offscreen.

- [BinaryFlower](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-binaryflower) · Visualizes binary state through a rendered flower-like form. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BinaryFlower.tsx)
- [BlackHoleInteractives](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-blackholeinteractives) · Groups the playable and visual interpretations of black-hole phenomena. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BlackHoleInteractives.tsx)
- [BlockCodingDemo](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-blockcodingdemo) · Connects the arrangement of coding blocks to a view of the resulting layout. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BlockCodingDemo.tsx)
- [CategoryAsciiArtifact](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-categoryasciiartifact) · Shows an ASCII artifact tailored to a portfolio category. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryAsciiArtifact.tsx)
- [CategoryObject3D](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-categoryobject3d) · Renders an interactive three-dimensional category object. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryObject3D.tsx)
- [CodeBlockStudy](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-codeblockstudy) · Pairs source code with the project decision or behavior it demonstrates. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CodeBlockStudy.tsx)
- [CryptoCoinOrbit3D](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-cryptocoinorbit3d) · Renders the orbiting coin object used in the crypto illustration. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CryptoCoinOrbit3D.tsx)
- [CryptoDesignSignature](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-cryptodesignsignature) · Shows the crypto discipline’s dedicated visual signature. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CryptoDesignSignature.tsx)
- [CryptoHeroCoins](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-cryptoherocoins) · Arranges coin artwork for the crypto category introduction. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CryptoHeroCoins.tsx)
- [EnigmaInteractive](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-enigmainteractive) · Lets a visitor inspect activation and connections in the Enigma interpretation. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/EnigmaInteractive.tsx)
- [FintechCoinOrbit3D](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-fintechcoinorbit3d) · Renders the orbiting coin visual used in the fintech introduction. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FintechCoinOrbit3D.tsx)
- [FintechHeroCoins](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-fintechherocoins) · Arranges the coin artwork in the fintech category introduction. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FintechHeroCoins.tsx)
- [GenerativeCanvas](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-generativecanvas) · Hosts an original generated visual on an interactive canvas. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GenerativeCanvas.tsx)
- [GlanceableDemo](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-glanceabledemo) · Demonstrates lightweight wearable interactions and short responses. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlanceableDemo.tsx)
- [GlasslyDemo](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-glasslydemo) · Shows coordinated phone and glasses states in the Glassly walkthrough. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlasslyDemo.tsx)
- [HandTracker](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-handtracker) · Connects optional hand input to supported portfolio interactions. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/HandTracker.tsx)
- [HarpStory](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-harpstory) · Shows the harp mechanism and its role in the instrument story. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/HarpStory.tsx)
- [HeroObjects3D](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-heroobjects3d) · Provides the three-dimensional forms used in the home hero. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/HeroObjects3D.tsx)
- [HeroScene](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-heroscene) · Composes and renders the portfolio’s connected-object hero. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/HeroScene.tsx)
- [HexaPlayingSurface](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-hexaplayingsurface) · Presents the playable hexagonal surface used by the Jugalbandi interpretation. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/jugalbandi-anatomy/HexaPlayingSurface.tsx)
- [InstrumentStory](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-instrumentstory) · Connects the instrument’s construction to its performable behavior. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/InstrumentStory.tsx)
- [JugalbandiAnatomy](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-jugalbandianatomy) · Identifies the instrument’s parts and their visual and functional relationships. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/jugalbandi-anatomy/JugalbandiAnatomy.tsx)
- [JugalbandiDuet](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-jugalbandiduet) · Shows a playable exchange between human input and the instrument’s response. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/jugalbandi-anatomy/JugalbandiDuet.tsx)
- [JugalbandiMechanismStudy](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-jugalbandimechanismstudy) · Shows how a performer’s action travels through the instrument and its response. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/JugalbandiMechanismStudy.tsx)
- [LightingSlider](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-lightingslider) · Lets a reader compare lighting values by adjusting a scene control. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/LightingSlider.tsx)
- [MechanismStory](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-mechanismstory) · Explains the relationship between movement, parts, and visible response. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/MechanismStory.tsx)
- [MentraSourcePrototype](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-mentrasourceprototype) · Presents a Mentra interface prototype inside the portfolio experience. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/MentraSourcePrototype.tsx)
- [MoniacHydraulic](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-moniachydraulic) · Renders the hydraulic relationships represented by the MONIAC. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/MoniacHydraulic.tsx)
- [MoniacSimulator](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-moniacsimulator) · Lets visitors change model inputs and observe the resulting system behavior. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/MoniacSimulator.tsx)
- [OmakaseArcade](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-omakasearcade) · Presents the playable arcade interpretation of the sushi interaction. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/omakase/OmakaseArcade.tsx)
- [OriginalExperiment](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-originalexperiment) · Wraps an original experiment in the format used by the experience archive. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/physical-worlds/OriginalExperiment.tsx)
- [OriginalInterfaceExperience](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-originalinterfaceexperience) · Frames the portfolio’s view of an original interactive interface artifact. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/OriginalInterfaceExperience.tsx)
- [PhysicalWorld](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-physicalworld) · Presents the entry, controls, and fallbacks for a spatial project recreation. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/physical-worlds/PhysicalWorld.tsx)
- [PlaybookTopicObject](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-playbooktopicobject) · Renders the visual object associated with a playbook principle. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PlaybookTopicObject.tsx)
- [PocketArcade](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-pocketarcade) · Hosts playable pieces in the compact arcade interface. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PocketArcade.tsx)
- [ProductPrototypes](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-productprototypes) · Arranges the available product prototypes for selection and inspection. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/ProductPrototypes.tsx)
- [RaahiServiceStudy](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-raahiservicestudy) · Presents the map and rider journey decisions that define the Raahi service. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/RaahiServiceStudy.tsx)
- [RoomScene](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-roomscene) · Renders the navigable room scene for the selected physical project. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/physical-worlds/RoomScene.tsx)
- [RouteDemo](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-routedemo) · Presents a bounded route or navigation interaction as a demonstration. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/RouteDemo.tsx)
- [SaltSimulation](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-saltsimulation) · Interprets the salt story as an interactive material and spatial experience. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SaltSimulation.tsx)
- [ScenicStudy](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-scenicstudy) · Frames the scenic model with its explanatory chapters and evidence. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ScenicStudy.tsx)
- [ScenicViewport](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-scenicviewport) · Hosts the inspectable view of a scenic model. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ScenicViewport.tsx)
- [ShuffleInteractive](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-shuffleinteractive) · Demonstrates a linked set of controls where one adjustment changes available options. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ShuffleInteractive.tsx)
- [ShuffleScene](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-shufflescene) · Renders the physical Shuffle board for its digital interpretation. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/shuffle/ShuffleScene.tsx)
- [SpacetimeFabricScene](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-spacetimefabricscene) · Renders an interactive spatial interpretation of spacetime distortion. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SpacetimeFabricScene.tsx)
- [StageAnatomy](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-stageanatomy) · Breaks a stage assembly into its visible parts and relationships. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StageAnatomy.tsx)
- [StageRotation](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-stagerotation) · Demonstrates the movement of a rotating scenic platform. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/StageRotation.tsx)
- [StageStory](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-stagestory) · Walks through stage construction and the resulting scenic sequence. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/StageStory.tsx)
- [StageWorkshop](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-stageworkshop) · Lets a visitor explore the stage’s construction and movement. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StageWorkshop.tsx)
- [ValidationExercise](https://designwhich.works/guidelines/#guidelines/interactive-demos/component-validationexercise) · Lets a visitor step through a bounded example of a product validation task. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/ValidationExercise.tsx)

## Editors, toolbars, and canvas chrome

Rulers, zoom, tool selection, properties, modes, and editor feedback.

[Open the example](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/preview)

Keep the selected tool, object, and mode visible. Pair canvas gestures with controls or shortcuts and leave the current selection intelligible when the properties panel changes.

- Tool inactive
- Selected
- Editing
- Empty canvas
- Undo or reset
- Zoom changed

Do not intercept typing in editable fields. Provide a keyboard path for essential operations and confirm tools remain understandable outside the canvas.

- [FigmaGrid](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-figmagrid) · Renders the optional canvas reference grid. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaGrid.tsx)
- [FigmaRuler](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-figmaruler) · Shows a canvas scale along the page edge. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaRuler.tsx)
- [FigmaZoom](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-figmazoom) · Exposes the controls for changing the canvas zoom level. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaZoom.tsx)
- [GlyphEditor](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-glypheditor) · Controls the editable glyph workspace and its drawing tools. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlyphEditor.tsx)
- [GlyphPlayground](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-glyphplayground) · Lets a reader try glyph variations in an interactive specimen. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlyphPlayground.tsx)
- [PixelPainting](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-pixelpainting) · Presents the portfolio’s pixel painting as an interactive canvas. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PixelPainting.tsx)
- [StudioCanvas](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-studiocanvas) · Provides the editable work surface for objects and selection in the studio tool. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioCanvas.tsx)
- [StudioProperties](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-studioproperties) · Exposes editable properties for the selected studio object. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioProperties.tsx)
- [StudioStatusBar](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-studiostatusbar) · Reports the current studio mode, zoom, or editing state. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioStatusBar.tsx)
- [StudioToolbar](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-studiotoolbar) · Lets a visitor choose the active editing tool. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioToolbar.tsx)
- [ToolsCanvas](https://designwhich.works/guidelines/#guidelines/editor-and-canvas/component-toolscanvas) · Presents the portfolio’s tool symbols within an interactive canvas. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ToolsCanvas.tsx)

## Shells, panels, and responsive layout

Page shells, sidebars, docked panels, split views, and responsive regions.

[Open the example](https://designwhich.works/guidelines/#guidelines/layout-and-shells/preview)

Define the reading order before arranging columns. Use a docked panel when the surrounding context is still needed and a separate surface when the task takes over the viewport.

- Wide
- Narrow
- Panel open
- Panel collapsed
- Panel moved

Preserve a predictable focus order at every width, keep active controls out of overlapping fixed layers, and verify usable reflow with enlarged text.

- [ExperienceChatLayout](https://designwhich.works/guidelines/#guidelines/layout-and-shells/component-experiencechatlayout) · Wraps project experiences with the shared portfolio chat surface. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/workspace/ExperienceChatLayout.tsx)
- [RootLayout](https://designwhich.works/guidelines/#guidelines/layout-and-shells/component-rootlayout) · Supplies the shared route shell, site overlays, and navigation lifecycle for portfolio pages. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/RootLayout.tsx)

## Headings, labels, quotes, and captions

Editorial hierarchy and the supporting text around an artifact.

[Open the example](https://designwhich.works/guidelines/#guidelines/typographic-components/preview)

Give headings a meaningful level and keep short labels close to their controls or surfaces. Use quotes for attributed passages and captions to identify evidence.

- Display heading
- Section heading
- Label
- Caption
- Quote
- Long or localized text

Check hierarchy without visual presentation. Verify wrapping, text scaling, contrast, and that metadata stays connected to the correct object.

- [CsCallout](https://designwhich.works/guidelines/#guidelines/typographic-components/component-cscallout) · Highlights a constraint, takeaway, or decision in the reading flow. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsCallout.tsx)
- [CsPullquote](https://designwhich.works/guidelines/#guidelines/typographic-components/component-cspullquote) · Separates an attributed quote from the surrounding editorial text. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsPullquote.tsx)
- [FigmaFrameLabel](https://designwhich.works/guidelines/#guidelines/typographic-components/component-figmaframelabel) · Pairs a compact frame caption with the artifact it identifies. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaFrameLabel.tsx)
- [TextHighlight](https://designwhich.works/guidelines/#guidelines/typographic-components/component-texthighlight) · Emphasizes a phrase within an existing text hierarchy. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TextHighlight.tsx)

## Theme and preferences

Appearance controls, optional tools, analytics preferences, and persistent choices.

[Open the example](https://designwhich.works/guidelines/#guidelines/theme-and-settings/preview)

The portfolio initializes light or dark from the saved choice or the system preference and exposes a binary toggle. The standalone web starter also offers System as an explicit choice. Apply appearance changes without losing the current place or interaction state.

- System
- Light
- Dark
- User override
- Storage unavailable

Name the selected preference and keep changes reversible. Test text, controls, focus, media, and translucent surfaces in each appearance. Keep optional analytics preference changes accessible after the initial choice.

- [PortfolioAnalytics](https://designwhich.works/guidelines/#guidelines/theme-and-settings/component-portfolioanalytics) · Presents analytics preferences and applies the visitor’s choice to optional portfolio measurement. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PortfolioAnalytics.tsx)
- [SiteInteractionTools](https://designwhich.works/guidelines/#guidelines/theme-and-settings/component-siteinteractiontools) · Hosts optional site preferences and editor-style interaction controls. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SiteInteractionTools.tsx)
- [ThemeToggle](https://designwhich.works/guidelines/#guidelines/theme-and-settings/component-themetoggle) · Switches the shared portfolio between its light and dark appearances. [Source](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ThemeToggle.tsx)
