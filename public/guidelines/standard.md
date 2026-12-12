# Project Design Standard

Version 1.2.0 · Designwhich.works

This is how we frame a design problem, test the part that matters, and make the reasoning visible to the people building it.

## Frame the work

- Start with the person. Name the situation, the pressure they are under, and the decision or action they need to take.
- Design the whole loop. Trace the way in, what the person needs to see before committing, and what happens after a handoff, error, or change of mind.
- Prototype the behavior. Pick the assumption that could change the direction. Build the smallest thing that lets someone try the interaction, including timing, feedback, or recovery.
- Show what changed. Put the evidence next to the decision. Share what your team observed, the direction it supports, and what remains open.

Use this kickoff instruction in a project brief, an agent prompt, or AGENTS.md. Record the standard version in the project so everyone reviews against the same rules.

```text
Use the Project Design Standard at https://designwhich.works/guidelines/standard.md. Start with the person and the decision they have to make. Map the whole journey, including handoffs and recovery. Identify the riskiest assumption and propose the smallest prototype to test it. State what evidence would change the direction. Apply the shared foundations and components once the behavior is clear. Record decisions, deviations, and remaining questions.
```

## Decision brief

Write this while the work can still change. Review it with whoever will design, build, or operate the experience.

```text
Project, owner, and standard version:
Person, situation, and pressure:
Decision or action they need to take:
Journey, handoffs, and recovery:
Riskiest assumption and why it matters:
Smallest prototype and what to watch for:
Evidence that would change the direction:
Decision, trade-off, and open question:
Platform, access, and brand constraints:
```

If a detail is missing, record the assumption. Ask for input when the choice would change the primary flow, product promise, or delivery scope.

## Try it on real work

Use these public studies to practice framing a decision. The review prompts are starting points for a prototype, and the case studies show the available evidence.

- [Mentra](https://designwhich.works/guidelines/#guidelines/project-mentra) uses the smallest display for a response in context and the phone for setup and browsing.
- [Raahi](https://designwhich.works/guidelines/#guidelines/project-raahi-project) keeps a parking choice tied to its location as the rider moves between the map and the detail.
- [ExecutiveLens](https://designwhich.works/guidelines/#guidelines/project-executivelens) keeps the citation and human review beside a proposed follow-up.

Read the [portfolio playbook](https://designwhich.works/playbook) for the full set of working values.

## Required design rules

- Make the current object, its state, and the next action recognizable. Start with the primary journey and include the meaningful loading, empty, error, success, disabled, permission, and recovery states it may encounter.
- Design the widest and narrowest supported layouts from the same reading order. Preserve a person’s selection or progress through changes of view where the task depends on it.
- Use recognizable controls with visible labels and keyboard focus. Keep touch and keyboard access to important actions, communicate changes in text, and make essential information available without sound, color, hover, drag, or motion alone.
- Name shared values by role. Put colors, spacing, type, radii, focus, and motion in tokens or a platform theme. Reuse shared controls and patterns before making another variant.
- Caption informative media, attribute assets at their source, and label prototypes or illustrative data. Match product claims to evidence and keep restricted information out of the delivered files.

## Platform defaults

For a new web project, start with the [web starter stylesheet](https://designwhich.works/guidelines/web-tokens.css). Copy it into the project, then map the named roles onto its theme or design-system variables. It provides accessible color pairings, consistent spacing and type, focus tokens, light and dark appearances, and reduced-motion timings.

Use the [foundations](https://designwhich.works/guidelines/#guidelines/foundations) and [components](https://designwhich.works/guidelines/#guidelines/components) for application examples. Use the [plain-text component reference](https://designwhich.works/guidelines/components.md) to choose the pattern, states, and checks for each surface in the primary journey. For native apps and physical experiences, use the platform’s established controls and materials, then apply the required rules to the supported inputs, feedback, and recovery paths.

For an existing site, inventory the current shared shell, navigation, appearance controls, and page types before applying the examples. Preserve those established patterns when they serve the same user need. The [portfolio page patterns](https://designwhich.works/guidelines/#guidelines/portfolio) document how this site uses its own navigation and adapts its layout to discovery, reading, archives, and interactive work.

Typography families, brand accents, imagery, and density can follow the project’s existing identity. Confirm that the result preserves the roles and checks in this standard. Use the [project guides](https://designwhich.works/guidelines/#guidelines/projects) to see how those choices vary in practice.

## Record project decisions

When a project needs a different default or pattern, record the rule, the reason, what you chose, and how you will test it. A client or platform requirement can define an appropriate alternative where it satisfies the same user need.

```text
Decision:
Standard rule or default:
Project constraint:
Chosen behavior:
How we will verify it:
```

Update the matching guidance when a verified pattern serves the same user need. Cite the rendered example, explain when the pattern applies, and carry the update into the web guide and downloadable reference. Record failures in access, accessibility, or recovery as issues to resolve.

## Review before release

- Walk the primary task from start to completion and try one realistic failure or recovery path.
- At the supported widths and with enlarged text, verify reading order, visible labels, and reflow. For web, check a narrow mobile width and a desktop width.
- Use keyboard and touch where applicable. Check focus, status announcements, contrast in each appearance, reduced motion, and any hidden or offscreen activity.
- Check the actual deliverable for broken links, missing states, asset credits, public claims, and restricted content.
- Record the standard version, any departures, the evidence for completed checks, and anything still unverified.
