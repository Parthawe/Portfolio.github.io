# Designwhich Design System

A reusable web starter, interactive examples, and a Codex skill based on the Designwhich.works Project Design Standard.

- [Try the web library](https://designwhich.works/guidelines/try/demo/index.html)
- [Download the web starter ZIP](https://designwhich.works/guidelines/downloads/designwhich-web-library.zip)
- [Download the Handoff starter ZIP](https://designwhich.works/guidelines/downloads/designwhich-handoff-starter.zip)
- [Download the Codex skill ZIP](https://designwhich.works/guidelines/downloads/designwhich-design-system-skill.zip)
- [Explore the portfolio component reference](https://designwhich.works/guidelines/#guidelines/components/topics)

## Try it locally

Unzip the web starter and open `demo/index.html`. The demo's CSS and JavaScript are local files and require no server or build tool.

## Start from a complete review flow

[Handoff](handoff/README.md) brings the components together in a review queue, a release detail page, and review history. The Handoff download includes the example source and the shared styles.

## Use it in a project

Copy `src/tokens.css` and `src/components.css` into your project, or install directly from GitHub.

```sh
npm install github:Parthawe/designwhich-design-system
```

Load the tokens before the components and put `class="dw"` on the application shell. Import the optional script when using the theme selector or dialog triggers from the demo.

```js
import 'designwhich-design-system/tokens.css'
import 'designwhich-design-system/components.css'
import 'designwhich-design-system/interactions.js'
```

```html
<main class="dw">
  <section class="dw-card">
    <h1>Review a change</h1>
    <a class="dw-button" data-variant="primary" href="/review">Open review</a>
  </section>
</main>
```

The starter includes tokens, buttons and links, navigation, cards, glass surfaces, callouts, badges, field and status styles, disclosures, dialogs, tables, and media frames. The workbench lets you try buttons, forms, dialogs, surfaces, and AI review, then copy the markup for the current example. It also shows live color tokens in both appearances. The portfolio reference documents additional site-specific components and their source files.

## Use the Codex skill

Download and unzip the skill. Copy the entire `designwhich-design-system` skill folder into your Codex skills directory, `~/.codex/skills` by default. Then invoke `$designwhich-design-system` when planning, building, or reviewing a project. The skill includes an offline copy of the Project Design Standard and component reference.

## Sources

The [portfolio repository](https://github.com/Parthawe/Portfolio.github.io) maintains the standard and library sources. The public packages contain the web starter, demo, skill, and published reference material, under the included MIT license. To export a release from the portfolio checkout, run `bun run design:package <export-directory>`. Packaging uses the system `zip` command.
