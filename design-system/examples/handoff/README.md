# Handoff starter

Handoff is a release-review workspace built with the Designwhich web library. It shows how to connect a review queue, a release detail page, and review history using the same components and tokens.

## Run locally

Download and extract the Handoff starter, or clone the [Designwhich Design System repository](https://github.com/Parthawe/designwhich-design-system). From the extracted folder or repository root, start a static server:

```sh
python3 -m http.server 4195 --bind 127.0.0.1
```

Open [Handoff on localhost](http://localhost:4195/handoff/). The starter uses JavaScript modules, so serve the folder over HTTP. It uses plain HTML, CSS, and JavaScript with no build step or dependencies to install.

## Make it your own

- Edit `handoff/catalog.js` to replace the sample handoffs, evidence, and review records with your own.
- Edit `handoff/review.js` to adapt the review form, decisions, and navigation. The confirmation step is shared by approval and change requests.
- Edit `handoff/review-store.js` to replace browser storage if your project needs shared reviews or sign-in.
- Keep the shared tokens and components in `src/`. Use `handoff/styles.css` for project layout and typography.

New reviews are stored in the current browser. The included evidence and sample history are illustrative. The [Handoff guide](https://designwhich.works/guidelines/#guidelines/handoff) explains how the components fit together. The [Project Design Standard](https://designwhich.works/guidelines/standard.md) describes how to adapt the flow and check the result.
