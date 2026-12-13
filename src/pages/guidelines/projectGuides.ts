// Each entry describes a public artifact. Keep reviewer materials out of this file.
type ProjectGuide = {
  context: string
  decision: string
  evidence: string
  review: string
}

export const projectGuides: Record<string, ProjectGuide> = {
  mentra: {
    context: 'Smart glasses, a phone companion, and an app ecosystem have to feel like one product.',
    decision: 'Use the glasses for a brief response in context. Give the companion app the space for setup, browsing, and settings.',
    evidence: 'Compare the wearable and mobile surfaces in the MentraOS case study and companion-app slides.',
    review: 'At a handoff, check that the same app name and state are recognizable on both surfaces.',
  },
  'transfi-project': {
    context: 'Cross-border checkout has to make the payment legible before someone commits.',
    decision: 'Keep the amount and transaction state in view as the payment changes steps. Show a distinct confirmation when the transaction completes.',
    evidence: 'Read the public checkout excerpt and its annotated decision slides.',
    review: 'Ask a reviewer to point out what they are paying, what has happened, and what they can do next at each step.',
  },
  'clawed-chat': {
    context: 'A web hub teaches people how to deploy an agent. Proposed approval interfaces explore how it should ask for permission later.',
    decision: 'Separate setup instructions by deployment path. In an approval proposal, identify the draft, the action to approve, and the resulting receipt.',
    evidence: 'Compare the shipped website captures with the explicitly proposed approval flow.',
    review: 'Check that closing a proposal cannot be mistaken for approving it and that the result has its own visible state.',
  },
  'raahi-project': {
    context: 'Parking is a spatial service that starts on a map and continues on the street.',
    decision: 'Let the rider inspect a location in context before presenting a confirmation. Carry the same destination language into subsequent service touchpoints.',
    evidence: 'Follow the map and location details in the public Raahi service study. UI and research credits include Parth Pawar and Sampada Inamdar.',
    review: 'Have someone select a space, inspect its detail, and return to the same area of the map without searching again.',
  },
  'said-over-dinner': {
    context: 'Two people at a touchscreen table share food memories and compose one illustrated dish.',
    decision: 'Orient a place setting toward each participant. Make turn-taking visible and bring both contributions into the shared center.',
    evidence: 'Watch the authored public replay and inspect the table and plate illustrations in the case study.',
    review: 'From either seat, check who goes next and whether both contributions can still be recognized in the final plate.',
  },
  zentipay: {
    context: 'A transfer flow has to communicate price, progress, and recovery before and after commitment.',
    decision: 'Show the cost at review and make the transfer state explicit on subsequent screens.',
    evidence: 'Compare the public transfer and account screen strips in the quick glimpse.',
    review: 'Verify that a person can distinguish reviewing a transfer from submitting it and can tell what happened afterward.',
  },
  executivelens: {
    context: 'An AI meeting workspace surfaces potential decisions and follow-up for review.',
    decision: 'Keep the evidence near the proposed action. Give the reviewer a transcript reference, an owner, and an explicit unresolved state.',
    evidence: 'Seek through the prepared MeetingTimeline replay and open the citation associated with a proposed action.',
    review: 'Check whether a reviewer can trace a proposal to its source and tell which follow-up still needs a human decision.',
  },
  'mentra-miniapps': {
    context: 'Small apps need to be discoverable on a phone and usable in short interactions on glasses.',
    decision: 'Design around a single glanceable action and use the larger companion surface for discovery and context.',
    evidence: 'Compare the public screen strips and the case study’s labeled platform behavior proposals.',
    review: 'Describe what each example lets someone do in one glance or one voice turn. Separate existing screens from platform proposals.',
  },
  'ballah-code': {
    context: 'An AI assistant in an IDE can touch both a conversation and the work it helps change.',
    decision: 'Expose tools and their state beside the conversation so people can inspect what the assistant is doing.',
    evidence: 'Look for the tool and review states in the public product story.',
    review: 'At every step, identify the suggested action, what has already happened, and where the developer can inspect the change.',
  },
  'vj-software': {
    context: 'Residents need to understand a physical location before booking it.',
    decision: 'Put the layout and comparable choices ahead of the reservation action.',
    evidence: 'Inspect the map and layout-aware booking examples in VJ Parivar.',
    review: 'Ask someone to explain where the chosen option sits relative to its neighbors before they book.',
  },
  'office-of-diversity': {
    context: 'A dense report needs a readable public web structure.',
    decision: 'Organize material into responsive sections and keep a text path alongside the visual summaries.',
    evidence: 'Read the web publishing examples in the portfolio entry.',
    review: 'At a phone width and with enlarged text, check that summaries and heading order still convey the report structure.',
  },
  jugalbandi: {
    context: 'A physical instrument brings a performer and a responsive computational system into the same improvisation.',
    decision: 'Make the role of a gesture intelligible by tracing it from the player through the mechanism into sound and response.',
    evidence: 'Follow the mechanism study and performance material. The original case study provides the artist, mentor, and filming credits.',
    review: 'Try one gesture at a time and check that an observer can distinguish the input, sound, and response even without audio.',
  },
  enigma: {
    context: 'A light sculpture gives physical form to activity in a neural network.',
    decision: 'Map input, connection, and response to visible changes in the object. Use the sequence to teach the relationship.',
    evidence: 'Follow the interactive model and the documented physical sculpture in the case study.',
    review: 'Ask a viewer to trace a single input through the sculpture and identify where its response appears.',
  },
  shuffle: {
    context: 'A finite budget of attention becomes a physical board of linked faders.',
    decision: 'Make the trade-off happen in the control. Raising one fader makes the others move.',
    evidence: 'Inspect the motorized fader demonstration and the companion simulation.',
    review: 'Move one control and check that the resulting change elsewhere is immediate, visible, and explainable.',
  },
  'the-omakase': {
    context: 'A multiplayer sushi game takes its rhythm from physical controls and shared play.',
    decision: 'Develop controller actions and game feedback together so each physical action has a recognizable result.',
    evidence: 'Compare the original controllers, play footage, and arcade interpretation.',
    review: 'Have a new player try one move while a second person watches. Both should be able to tell whether it registered.',
  },
  ibm: {
    context: 'The study explores analysis under a constraint that sensitive genomic inputs remain protected.',
    decision: 'Use the privacy constraint to define the workflow and explain what investigators can learn from the available output.',
    evidence: 'Read the encrypted-computation and analysis framing in the public research entry.',
    review: 'Name which input stays protected and which output is available, and label research exploration separately from demonstrated deployment.',
  },
  medimorpho: {
    context: 'The public glimpse presents an independent multilingual healthcare service concept.',
    decision: 'Make the meaning of an encounter and its next step visible together so a person can act on what they understood.',
    evidence: 'Read the public case summary and its stated research scope.',
    review: 'Ask someone to restate the next step in their own words. Keep the example independent of private research records.',
  },
  'the-point-cdc': {
    context: 'A community website has to help residents find relevant programs and services.',
    decision: 'Group the site around what residents are trying to do, using accessible and descriptive destinations.',
    evidence: 'Compare the information architecture and program navigation in the public case study.',
    review: 'Give a new visitor one program-finding task and check whether the first navigation label they choose leads to it.',
  },
  'ai-voice': {
    context: 'A voice selection tool has to make suitability apparent across different customer moments.',
    decision: 'Pair voice choices with scenario-based evaluation so people can compare delivered behavior.',
    evidence: 'Use the quick glimpse for the public role and evaluation framing.',
    review: 'Play the same illustrative scenario for two options and ask which delivery difference affects the choice.',
  },
  cuetv: {
    context: 'The public glimpse spans discovery, promotion, and playback for a media platform.',
    decision: 'Keep the media identity recognizable between a discovery surface and the path to playback.',
    evidence: 'Use the public project glimpse for the stated browsing and playback scope.',
    review: 'Follow a public example from discovery to playback and check where title, selection, and progress appear.',
  },
  'code-for-build': {
    context: 'An educational prototype makes abstract web layout concepts tangible.',
    decision: 'Pair a 3D block arrangement with the resulting page preview, so each lesson has an observable outcome.',
    evidence: 'Compare the blocks and preview in the archived prototype glimpse.',
    review: 'Move one block and ask a learner to explain the corresponding change in the web layout.',
  },
  'making-of-time': {
    context: 'Three studies express measurement through shadow, mechanism, and code.',
    decision: 'Give each medium one visible relationship to time so people can compare how the same idea changes across media.',
    evidence: 'Compare the three artifacts documented in the project.',
    review: 'For each artifact, name what changes when time advances and what information the material contributes.',
  },
  'black-hole': {
    context: 'Physical models and digital studies make abstract black hole phenomena observable.',
    decision: 'Give each station a specific phenomenon and leave room to notice the relationship between a visitor’s action and the model.',
    evidence: 'Compare the exhibited models with the labeled interactive interpretations.',
    review: 'Check that each label states what the model demonstrates and distinguishes the analogy from the phenomenon itself.',
  },
  'mentra-brand': {
    context: 'The identity covers a wearable object, packaging, printed matter, and the launch.',
    decision: 'Carry the same visual hierarchy through the package, enclosed material, and launch surface without flattening their different reading distances.',
    evidence: 'Compare the packaging and production artifacts in the case study, which lists the original project team.',
    review: 'Check which element reads first at shelf distance, at hand distance, and on screen.',
  },
  'revolving-stage': {
    context: 'A rotating stage connects performer movement, technical constraints, and the timing of a scene.',
    decision: 'Design the rotation as a performance cue and document the platform behavior alongside the scenic intent.',
    evidence: 'Follow the model and documentation in the original stage study.',
    review: 'Walk through a scene change and identify the performer position, movement cue, and required clearance.',
  },
  'moniac-machine': {
    context: 'An interactive interpretation uses the MONIAC to teach relationships in an economic system.',
    decision: 'Give each control an observable effect so players can run a scenario and follow its consequences.',
    evidence: 'Try the documented cabinet-style interaction and compare it with the model described in the case study.',
    review: 'Change one input, observe the output, and explain what trade-off the model is intended to illustrate.',
  },
  'dumb-waiter-set-design': {
    context: 'A physical set interprets Harold Pinter’s play through enclosure, waiting, and a tightly controlled room.',
    decision: 'Concentrate attention on the service hatch and use doorways, materials, and sightlines to direct the experience of confinement.',
    evidence: 'Compare the scale set, spatial images, and references in the original study.',
    review: 'Trace sightlines from the audience and the performers to see whether the room’s focal point stays clear.',
  },
  'sea-of-salt': {
    context: 'A narrative object links the unfolding Norse story to grinding real salt.',
    decision: 'Time the physical action to the story so the material advances the experience.',
    evidence: 'Follow the artifact and the reading sequence in the public project.',
    review: 'Ask a reader where they would act and what in the narrative tells them the action matters.',
  },
  drowning: {
    context: 'A scenic study develops a performance atmosphere through layered materials, light, and movement.',
    decision: 'Test light and surface together in a scale model before committing the scene to a full-size treatment.',
    evidence: 'Compare the model and scene boards in the project study.',
    review: 'Check the performer silhouette from the audience viewpoint during both brighter and darker cues.',
  },
  sculpture: {
    context: 'A figure study progresses through anatomy, armature, and successive material corrections.',
    decision: 'Use intermediate forms to test proportion and support from multiple viewpoints.',
    evidence: 'Compare the process imagery with the final figure in the archive glimpse.',
    review: 'Photograph the work from the front, side, and three-quarter view to expose proportions hidden by one viewpoint.',
  },
  tedx: {
    context: 'The cityscape stage identity had to read in the venue and in recorded footage.',
    decision: 'Build the stage from layered forms that keep the speaker legible at live and camera distances.',
    evidence: 'Compare the stage system and production visuals in the original project.',
    review: 'Frame a wide audience view and a camera crop and check how the identity and speaker read in both.',
  },
  typeface: {
    context: 'Butler’s Slice explores a shared construction rule across an extended glyph set.',
    decision: 'Define the slice before extending it to new characters, then test it across weight changes and in running text.',
    evidence: 'Inspect the specimen and the examples of glyph construction in the typeface project.',
    review: 'Compare related glyphs and a full word at more than one weight. Fix an ambiguous letter in context.',
  },
  vishwaconclave: {
    context: 'A conference identity has to survive changes in medium, production schedule, and audience distance.',
    decision: 'Carry a recognizable mark and typographic hierarchy from the editorial and web material into event and motion applications.',
    evidence: 'Compare the original branding project with its companion motion case study.',
    review: 'Place an event frame, speaker announcement, and web composition side by side to check whether they read as one campaign.',
  },
  glassly: {
    context: 'A product story demonstrates how miniapps can appear across a phone and glasses.',
    decision: 'Use a synchronized demonstration of a recognizable everyday scenario to connect the two surfaces.',
    evidence: 'Open the website demo and visual rules in the Glassly case study. The hardware is credited there to Even Realities.',
    review: 'Watch both surfaces together and check whether the sequence is understandable before relying on a product claim.',
  },
}
