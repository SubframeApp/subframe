# Subframe

Subframe is a design tool for your codebase, and a coding agent with a canvas. It is built on HTML and CSS and works with any frontend stack.

Design with HTML and CSS on an infinite canvas, preview and visually edit your live app in the built-in browser, and work with Claude Code, Codex, or Subframe AI across your designs and code.

Subframe is available on the web and as a desktop app for macOS and Windows that connects to your local codebase, dev server, and coding agent.

This repository contains Subframe's open-source developer tools and docs; the app itself is developed separately.

[subframe.com](https://subframe.com) · [Docs](https://docs.subframe.com) · [Download](https://subframe.com/downloads) · [Slack community](https://join.slack.com/t/subframecommunity/shared_invite/zt-380uma6dv-_lr7_bDLU5DJcoygfUYkeQ) · [X](https://x.com/SubframeApp)

<img src=".github/assets/readme-hero.png" alt="Three tilted windows labelled Canvas, Browser and Agent show desktop and mobile Fieldnotes designs, the photo journal app running in Subframe's browser, and a chat planning photo geotagging with the agent searching code.">

## What's in this repo

- [`@subframe/cli`](packages/subframe-cli) ([npm](https://www.npmjs.com/package/@subframe/cli)): Sets up your project in code and syncs Subframe components into your codebase.
- [`@subframe/core`](packages/subframe-core) ([npm](https://www.npmjs.com/package/@subframe/core)): Runtime library for the components Subframe generates.
- [`packages/docs`](packages/docs): Source for [docs.subframe.com](https://docs.subframe.com).
- [`plugins/subframe`](plugins/subframe): Connects Codex, Cursor, and Antigravity agents to Subframe.
- [`starter-kits`](starter-kits): Minimal Next.js, Vite, and Astro projects set up for Subframe.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for build and test steps.

## License

[MIT](LICENSE).
