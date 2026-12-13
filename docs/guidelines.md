# Design guidelines

The public reference lives at `/guidelines/`. Start a new project by pointing collaborators to `/guidelines/standard.md`. It is the versioned project standard and the source for the rendered kickoff guide. Update the Markdown to change a rule or template. If section headings change, update `standardContent.ts` while preserving existing link IDs. The portable web starter is at `/guidelines/web-tokens.css`. Keep its version aligned with the standard.

Use the existing playbook, portfolio design system, shared CSS tokens, and public case studies as the editorial sources for the examples.

- Add an entry for each addition to the public listings in `src/pages/guidelines/projectGuides.ts`. Record the context, one design decision, a public artifact with credits, and a concrete review prompt. Keep proposal and prototype labels from the source.
- Keep request-access notes grounded in the public glimpse. The guidelines must contain only material that can ship on a public static site.
- Add public UI sources and families to `componentCatalog.ts` and record the purpose of each component in `componentPurposes.ts`. Run `bun run docs:components` to regenerate the portable reference. The catalog excludes infrastructure and reviewer-only implementations.
- Add shared topics in `src/pages/guidelines/content.ts`. Preserve topic and section IDs when editing an existing guide. Add an entry in `guideAliases` when consolidating a previously published topic. They are part of shared links such as `/guidelines/#guidelines/project-mentra/example`.
- Run `bun run qa:routes` for coverage and link checks, and `bun run build` to generate the GitHub Pages entrypoint.

The shell follows the [NALEJ Design Guidelines](https://github.com/Parthawe/nalej-design-guidelines/tree/18d7cba74927fa410c9ede82803a50d6ddcbfbe1). Its grain and Lato subsets come from that template. The Lato license is included with the files. The Design for Studio brand kit is the existing studio export, with its bundled notices and font licenses.

The web library sources live in `design-system/`. Run `bun run design:package <export-directory>` to rebuild the hosted demo and downloads and export the matching release for the [public repository](https://github.com/Parthawe/designwhich-design-system). The package script copies the current web tokens, project standard, and component reference into the release.
