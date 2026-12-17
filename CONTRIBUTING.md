# Contributing

Issues and pull requests are welcome. For a larger change, open an issue first so we can agree on the approach.

## Build and test

Node 24 and npm 11 are required (see `.nvmrc`).

```sh
npm ci
npm run lint
npm run ts
npm run test
```

Run a single workspace with `npx turbo run test --filter=@subframe/cli`.

## Changesets

A pull request that changes `@subframe/cli` needs a changeset:

```sh
npx changeset
```

Pick the package and the bump (patch, minor or major), write a one-line summary for the changelog, and commit the generated file in `.changeset/`. CI fails without one.

## `@subframe/core`

The source of `@subframe/core` lives in a private Subframe repository and is copied here whenever it changes, so edits to `packages/subframe-core` in this repo are overwritten by the next copy. Pull requests to core are still welcome: we port them over by hand and credit you.

Core is released from this repo. A release pull request adds a changeset for `@subframe/core` that describes what changed since the last release, and the "Version packages" pull request it produces publishes to npm.

By contributing you agree your work is released under the [MIT License](LICENSE).
