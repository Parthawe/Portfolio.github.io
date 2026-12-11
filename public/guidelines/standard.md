# Project Design Standard

Version 1.0.0 · Designwhich.works

Use this standard to start and review a project. It defines the shared design decisions, the choices the project needs to make, and the evidence needed to call the work complete.

## Start a project

Paste this in a kickoff prompt, project brief, or AGENTS.md. Add your brief below it.

```text
Apply the Project Design Standard at https://designwhich.works/guidelines/standard.md to this project. Read it before designing or implementing. Use the required rules, apply the relevant platform defaults, and record any departures and why. Propose a brief and primary flow using the template. At handoff, show which release checks passed and identify anything unverified.
```

Use the published version at kickoff and record its version in the brief. A team that needs a reproducible baseline can keep that copy in its repository. Review changes to the standard when starting the next milestone.

## Project brief

Write this before choosing a visual direction. Carry it through design, implementation, and review.

```text
Project and owner:
Standard version:
Audience and situation:
Primary task:
Success condition:
Platform and constraints:
Existing brand or system:
Needed states and recovery paths:
Project-specific decisions and reasons:
```

If a detail can be inferred from the project, record the assumption. Ask for input when an unresolved choice would change the primary flow, product promise, or delivery scope.

## Required design rules

- Make the current object, its state, and the next action recognizable. Start with the primary journey and include the meaningful loading, empty, error, success, disabled, permission, and recovery states it may encounter.
- Design the widest and narrowest supported layouts from the same reading order. Preserve a person’s selection or progress through changes of view where the task depends on it.
- Use recognizable controls with visible labels and keyboard focus. Keep touch and keyboard access to important actions, communicate changes in text, and make essential information available without sound, color, hover, drag, or motion alone.
- Name shared values by role. Put colors, spacing, type, radii, focus, and motion in tokens or a platform theme. Reuse shared controls and patterns before making another variant.
- Caption informative media, attribute assets at their source, and label prototypes or illustrative data. Match product claims to evidence and keep restricted information out of the delivered files.

## Platform defaults

For a new web project, start with the [web starter stylesheet](https://designwhich.works/guidelines/web-tokens.css). Copy it into the project, then map the named roles onto its theme or design-system variables. It provides accessible color pairings, consistent spacing and type, focus tokens, light and dark appearances, and reduced-motion timings.

Use the [foundations](https://designwhich.works/guidelines/#guidelines/foundations) and [components](https://designwhich.works/guidelines/#guidelines/components) for application examples. Use the [plain-text component reference](https://designwhich.works/guidelines/components.md) to choose the pattern, states, and checks for each surface in the primary journey. For native apps and physical experiences, use the platform’s established controls and materials, then apply the required rules to the supported inputs, feedback, and recovery paths.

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

Propose updates to the shared standard when the same departure becomes useful across multiple projects.

## Review before release

- Walk the primary task from start to completion and try one realistic failure or recovery path.
- At the supported widths and with enlarged text, verify reading order, visible labels, and reflow. For web, check a narrow mobile width and a desktop width.
- Use keyboard and touch where applicable. Check focus, status announcements, contrast in each appearance, reduced motion, and any hidden or offscreen activity.
- Check the actual deliverable for broken links, missing states, asset credits, public claims, and restricted content.
- Record the standard version, any departures, the evidence for completed checks, and anything still unverified.
