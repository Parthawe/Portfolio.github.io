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

- [src/components/CollaboratorCursor.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CollaboratorCursor.tsx)
- [src/components/PointerCursorGlyph.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PointerCursorGlyph.tsx)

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

- [src/components/BrandIcon.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BrandIcon.tsx)
- [src/components/BackToTop.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BackToTop.tsx)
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

## Tabs, switches, and selection

Single choices, independent settings, filters, and toggles.

[Open the example](https://designwhich.works/guidelines/#guidelines/selection/preview)

Use tabs for sibling views, radio buttons for one choice, and a switch or checkbox for an independent setting. Keep filters associated with the results they change.

- Selected
- Unselected
- Focused
- Disabled
- Reset

Expose selection in text and semantics. Use arrow-key behavior for true tabs and radios. Preserve focus and the selected filter when results refresh.

- [src/components/FigmaSelect.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaSelect.tsx)
- [src/components/case-study/StudyExplorer.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StudyExplorer.tsx)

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

- [src/components/DrawingPad.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/DrawingPad.tsx)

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

- [src/components/PageLoader.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PageLoader.tsx)
- [src/components/PixelLoaderVisual.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PixelLoaderVisual.tsx)
- [src/components/ExperienceBoundary.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ExperienceBoundary.tsx)
- [src/components/anatomy-stories/DeferredStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/DeferredStory.tsx)
- [src/components/case-study/DeferredCodeBlockStudy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DeferredCodeBlockStudy.tsx)
- [src/components/case-study/DeferredMoniac.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DeferredMoniac.tsx)
- [src/components/case-study/DeferredObjectStudy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DeferredObjectStudy.tsx)

## Navigation bars and wayfinding

Primary navigation, chapter rails, breadcrumbs, footers, and back links.

[Open the example](https://designwhich.works/guidelines/#guidelines/navigation/preview)

Keep the same destination names across widths. Use the chapter rail inside a story and breadcrumbs for a real hierarchy. Give compact layouts an explicit way to open the complete menu.

- Current page
- Collapsed
- Expanded
- Scrolled
- Return to prior place

Mark the current destination semantically. Check keyboard order, safe-area spacing, and that fixed controls leave the reading content reachable.

- [src/components/Nav.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Nav.tsx)
- [src/components/Footer.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Footer.tsx)
- [src/components/FooterContent.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FooterContent.tsx)
- [src/components/case-study/BottomNav.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/BottomNav.tsx)
- [src/components/case-study/NextProject.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/NextProject.tsx)
- [src/components/case-study/ReadingProgress.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ReadingProgress.tsx)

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

- [src/components/CompactSheet.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CompactSheet.tsx)
- [src/components/FigmaContextMenu.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaContextMenu.tsx)
- [src/components/PocketArcadeLauncher.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PocketArcadeLauncher.tsx)
- [src/components/studio/StudioMenuBar.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioMenuBar.tsx)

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

- [src/components/FigmaChrome.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaChrome.tsx)
- [src/components/FigmaHUD.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaHUD.tsx)
- [src/styles/base.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/base.css)
- [src/styles/tokens.css](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/styles/tokens.css)

## Search, filters, and results

Filter fields, result counts, sorting, and no-match recovery.

[Open the example](https://designwhich.works/guidelines/#guidelines/search-and-filters/preview)

Use a descriptive search label and keep results next to it. Explain the active scope and preserve the query when someone inspects a result.

- Empty query
- Results
- No results
- Cleared
- Loading or failed lookup

Announce count changes without moving focus. Give a clear or reset action and verify long queries and keyboard interaction.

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

- [src/components/CategoryHero.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryHero.tsx)
- [src/components/CategoryHeroArtifact.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryHeroArtifact.tsx)
- [src/components/ClientsMarquee.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ClientsMarquee.tsx)
- [src/components/CoverArtwork.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CoverArtwork.tsx)
- [src/components/CoverPreview.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CoverPreview.tsx)
- [src/components/FlagshipProjectShowcase.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FlagshipProjectShowcase.tsx)
- [src/components/PortfolioSlider.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PortfolioSlider.tsx)
- [src/components/ProjectCard.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ProjectCard.tsx)
- [src/components/TiltCard.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TiltCard.tsx)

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

- [src/components/AsciiHeroImage.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/AsciiHeroImage.tsx)
- [src/components/Lightbox.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Lightbox.tsx)
- [src/components/case-study/CsBeforeAfter.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsBeforeAfter.tsx)
- [src/components/case-study/CsImage.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsImage.tsx)
- [src/components/case-study/CsScreenExplorer.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsScreenExplorer.tsx)
- [src/components/case-study/CsScreenStrip.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsScreenStrip.tsx)
- [src/components/case-study/CaseStudySlides.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CaseStudySlides.tsx)
- [src/components/case-study/CsReportReader.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsReportReader.tsx)
- [src/components/BookViewer.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BookViewer.tsx)

## Video, audio, and playback

Media controls, transcripts, audio opt-in, and playback recovery.

[Open the example](https://designwhich.works/guidelines/#guidelines/media-playback/preview)

Start with a poster and a named playback control. Offer captions or a written equivalent, and retain a fallback when a player or embed is unavailable.

- Poster
- Playing
- Paused
- Muted
- Ended
- Playback unavailable

Keep audio user-initiated. Test controls by keyboard and confirm that paused, muted, and ended states remain distinct.

- [src/components/AmbientAudio.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/AmbientAudio.tsx)
- [src/components/ExternalVideo.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ExternalVideo.tsx)
- [src/components/case-study/CsMediaSpotlight.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsMediaSpotlight.tsx)
- [src/components/MeetingTimeline.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/MeetingTimeline.tsx)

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

- [src/components/AnimatedCounter.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/AnimatedCounter.tsx)
- [src/components/ClockTrio.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ClockTrio.tsx)
- [src/components/case-study/CsArchDiagram.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsArchDiagram.tsx)
- [src/components/case-study/CsCompareTable.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsCompareTable.tsx)
- [src/components/case-study/CsFeatureGrid.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsFeatureGrid.tsx)
- [src/components/case-study/CsFlowDiagram.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsFlowDiagram.tsx)
- [src/components/case-study/CsInfoGrid.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsInfoGrid.tsx)
- [src/components/case-study/CsNumList.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsNumList.tsx)
- [src/components/case-study/CsProcessFlow.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsProcessFlow.tsx)
- [src/components/case-study/CsStatGrid.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsStatGrid.tsx)
- [src/components/case-study/CsSteps.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsSteps.tsx)
- [src/components/case-study/CsTimeline.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsTimeline.tsx)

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

- [src/components/ArtTownArchive.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ArtTownArchive.tsx)
- [src/components/ParthDoesSection.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ParthDoesSection.tsx)
- [src/components/PlaybookSection.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PlaybookSection.tsx)
- [src/components/ResearchImpactSection.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ResearchImpactSection.tsx)
- [src/components/case-study/CsBody.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsBody.tsx)
- [src/components/case-study/CsCredits.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsCredits.tsx)
- [src/components/case-study/CsExpandPreview.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsExpandPreview.tsx)
- [src/components/case-study/CsSection.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsSection.tsx)
- [src/components/case-study/CsThanks.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsThanks.tsx)
- [src/components/case-study/PracticeEntry.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/PracticeEntry.tsx)
- [src/components/case-study/ProjectHeader.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectHeader.tsx)
- [src/components/case-study/ProjectOverview.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectOverview.tsx)
- [src/components/case-study/ProjectQuickSummary.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectQuickSummary.tsx)

## Evidence, citations, and decision records

Source callouts, screen evidence, decision notes, and review links.

[Open the example](https://designwhich.works/guidelines/#guidelines/evidence/preview)

Place the source next to the claim. Give records a clear title and status when they represent research, proposals, examples, or shipped work.

- Source available
- Partial evidence
- Source unavailable
- Unverified claim

A reader should be able to follow the link to the supporting artifact and return without losing the claim or current chapter.

- [src/components/case-study/DecisionNote.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/DecisionNote.tsx)
- [src/components/case-study/ProjectRecord.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ProjectRecord.tsx)
- [src/components/case-study/RelatedProjectEvidence.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/RelatedProjectEvidence.tsx)
- [src/components/case-study/TransfiSlideStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/TransfiSlideStory.tsx)
- [src/components/case-study/StageDetails.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StageDetails.tsx)

## AI assistants, chat, and review

Ask Parth, workspace chat, citations, response states, and human review.

[Open the example](https://designwhich.works/guidelines/#guidelines/ai-assistants/preview)

Identify the assistant and its scope. Separate the prompt, response, evidence, and any approval or external action. Let people stop generation, retry, or reach a non-AI path.

- Ready
- Working
- Answer with sources
- Uncertain
- Error or offline
- Awaiting explicit review

Identify generated and prepared content. Keep sources close, preserve the prompt on error, announce status without repeating every token, and require explicit approval before an external change.

- [src/components/agent/AgentCharacter.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/AgentCharacter.tsx)
- [src/components/agent/AgentChat.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/AgentChat.tsx)
- [src/components/agent/PortfolioAgent.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/PortfolioAgent.tsx)
- [src/components/agent/PresentationBar.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/agent/PresentationBar.tsx)
- [src/components/workspace/PortfolioChat.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/workspace/PortfolioChat.tsx)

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

- [src/components/NdaGate.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/NdaGate.tsx)
- [src/components/case-study/NdaProcess.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/NdaProcess.tsx)
- [src/components/case-study/NdaPublicStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/NdaPublicStory.tsx)
- [src/components/TrustTierDemo.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TrustTierDemo.tsx)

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

- [src/components/EdgeFloats.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/EdgeFloats.tsx)
- [src/components/PixelTransition.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PixelTransition.tsx)
- [src/components/PortalReveal.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PortalReveal.tsx)
- [src/components/Reveal.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/Reveal.tsx)
- [src/components/SuperwhiteHighlight.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SuperwhiteHighlight.tsx)
- [src/components/TextReveal.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TextReveal.tsx)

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

- [src/components/BinaryFlower.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BinaryFlower.tsx)
- [src/components/BlackHoleInteractives.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BlackHoleInteractives.tsx)
- [src/components/BlockCodingDemo.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/BlockCodingDemo.tsx)
- [src/components/CategoryAsciiArtifact.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryAsciiArtifact.tsx)
- [src/components/CategoryObject3D.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CategoryObject3D.tsx)
- [src/components/CryptoCoinOrbit3D.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CryptoCoinOrbit3D.tsx)
- [src/components/CryptoDesignSignature.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CryptoDesignSignature.tsx)
- [src/components/CryptoHeroCoins.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/CryptoHeroCoins.tsx)
- [src/components/EnigmaInteractive.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/EnigmaInteractive.tsx)
- [src/components/FintechCoinOrbit3D.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FintechCoinOrbit3D.tsx)
- [src/components/FintechHeroCoins.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FintechHeroCoins.tsx)
- [src/components/GenerativeCanvas.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GenerativeCanvas.tsx)
- [src/components/GlanceableDemo.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlanceableDemo.tsx)
- [src/components/GlasslyDemo.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlasslyDemo.tsx)
- [src/components/HandTracker.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/HandTracker.tsx)
- [src/components/HeroObjects3D.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/HeroObjects3D.tsx)
- [src/components/HeroScene.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/HeroScene.tsx)
- [src/components/LightingSlider.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/LightingSlider.tsx)
- [src/components/MoniacHydraulic.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/MoniacHydraulic.tsx)
- [src/components/MoniacSimulator.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/MoniacSimulator.tsx)
- [src/components/PlaybookTopicObject.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PlaybookTopicObject.tsx)
- [src/components/PocketArcade.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PocketArcade.tsx)
- [src/components/RouteDemo.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/RouteDemo.tsx)
- [src/components/SaltSimulation.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SaltSimulation.tsx)
- [src/components/ShuffleInteractive.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ShuffleInteractive.tsx)
- [src/components/SpacetimeFabricScene.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SpacetimeFabricScene.tsx)
- [src/components/StageRotation.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/StageRotation.tsx)
- [src/components/anatomy-stories/HarpStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/HarpStory.tsx)
- [src/components/anatomy-stories/InstrumentStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/InstrumentStory.tsx)
- [src/components/anatomy-stories/MechanismStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/MechanismStory.tsx)
- [src/components/anatomy-stories/StageStory.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/anatomy-stories/StageStory.tsx)
- [src/components/case-study/CodeBlockStudy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CodeBlockStudy.tsx)
- [src/components/case-study/JugalbandiMechanismStudy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/JugalbandiMechanismStudy.tsx)
- [src/components/case-study/RaahiServiceStudy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/RaahiServiceStudy.tsx)
- [src/components/case-study/ScenicStudy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ScenicStudy.tsx)
- [src/components/case-study/ScenicViewport.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/ScenicViewport.tsx)
- [src/components/case-study/StageAnatomy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StageAnatomy.tsx)
- [src/components/case-study/StageWorkshop.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/StageWorkshop.tsx)
- [src/components/jugalbandi-anatomy/HexaPlayingSurface.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/jugalbandi-anatomy/HexaPlayingSurface.tsx)
- [src/components/jugalbandi-anatomy/JugalbandiAnatomy.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/jugalbandi-anatomy/JugalbandiAnatomy.tsx)
- [src/components/jugalbandi-anatomy/JugalbandiDuet.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/jugalbandi-anatomy/JugalbandiDuet.tsx)
- [src/components/omakase/OmakaseArcade.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/omakase/OmakaseArcade.tsx)
- [src/components/physical-worlds/OriginalExperiment.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/physical-worlds/OriginalExperiment.tsx)
- [src/components/physical-worlds/PhysicalWorld.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/physical-worlds/PhysicalWorld.tsx)
- [src/components/physical-worlds/RoomScene.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/physical-worlds/RoomScene.tsx)
- [src/components/prototypes/MentraSourcePrototype.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/MentraSourcePrototype.tsx)
- [src/components/prototypes/OriginalInterfaceExperience.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/OriginalInterfaceExperience.tsx)
- [src/components/prototypes/ProductPrototypes.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/ProductPrototypes.tsx)
- [src/components/prototypes/ValidationExercise.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/prototypes/ValidationExercise.tsx)
- [src/components/shuffle/ShuffleScene.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/shuffle/ShuffleScene.tsx)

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

- [src/components/FigmaGrid.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaGrid.tsx)
- [src/components/FigmaRuler.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaRuler.tsx)
- [src/components/FigmaZoom.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaZoom.tsx)
- [src/components/GlyphEditor.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlyphEditor.tsx)
- [src/components/GlyphPlayground.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/GlyphPlayground.tsx)
- [src/components/PixelPainting.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/PixelPainting.tsx)
- [src/components/ToolsCanvas.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ToolsCanvas.tsx)
- [src/components/studio/StudioCanvas.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioCanvas.tsx)
- [src/components/studio/StudioProperties.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioProperties.tsx)
- [src/components/studio/StudioStatusBar.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioStatusBar.tsx)
- [src/components/studio/StudioToolbar.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/studio/StudioToolbar.tsx)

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

- [src/components/RootLayout.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/RootLayout.tsx)
- [src/components/workspace/ExperienceChatLayout.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/workspace/ExperienceChatLayout.tsx)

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

- [src/components/FigmaFrameLabel.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/FigmaFrameLabel.tsx)
- [src/components/TextHighlight.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/TextHighlight.tsx)
- [src/components/case-study/CsCallout.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsCallout.tsx)
- [src/components/case-study/CsPullquote.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/case-study/CsPullquote.tsx)

## Theme and preferences

Appearance controls, text size, motion, and persistent choices.

[Open the example](https://designwhich.works/guidelines/#guidelines/theme-and-settings/preview)

Start with the system preference and let a visitor override it. Apply the choice consistently across surfaces while retaining the current place and interaction state.

- System
- Light
- Dark
- User override
- Storage unavailable

Name the selected preference and keep changes reversible. Test text, controls, focus, media, and translucent surfaces in each supported appearance.

- [src/components/ThemeToggle.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/ThemeToggle.tsx)
- [src/components/SiteInteractionTools.tsx](https://github.com/Parthawe/Portfolio.github.io/blob/main/src/components/SiteInteractionTools.tsx)
