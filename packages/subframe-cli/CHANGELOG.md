# @subframe/cli

## 1.215.8

### Patch Changes

- aabc36a: Commands no longer crash when the program reading their output closes the pipe early.

## 1.215.7

### Patch Changes

- 6ce0603: The CLI now only installs or updates `@subframe/core` within version 1, so a future major release of `@subframe/core` can't be pulled into your project by `subframe sync` or `subframe init`. Projects already on a newer major are left as they are.

## 1.215.6

### Patch Changes

- 1697851: Install `@subframe/core` with `pnpm add --ignore-workspace-root-check`, so a pnpm workspace root no longer fails with `ERR_PNPM_ADDING_TO_ROOT`.

## 1.215.5

### Patch Changes

- 2887b88: When the package manager used to install dependencies isn't installed, the CLI now says which one to install instead of failing with `spawn pnpm ENOENT`.

## 1.215.4

### Patch Changes

- 7f3243d: `subframe sync` now tells you to run init when `.subframe/sync.json` has no `importAlias`, instead of crashing.

## 1.215.3

### Patch Changes

- faa9c09: Install `@subframe/core` with bun or pnpm in projects that use `bun.lock` or `pnpm-workspace.yaml`, or that you ran the CLI from with `bunx` or `pnpm dlx`, instead of failing with npm on `catalog:` dependencies.

## 1.215.2

### Patch Changes

- 0053deb: Check the latest `@subframe/core` version without needing `curl` on your PATH, so `init` and `sync` work on machines that don't have it, such as Windows.

## 1.215.1

### Patch Changes

- ec358e4: `capture` says the page closed, instead of failing with an internal error, when its window or tab is closed before the capture finishes.

## 1.215.0

### Minor Changes

- 5f2a736: Add a `capture` command that captures a page of your running app into a file for the Subframe MCP tools `create_asset_upload` and `import_capture` to bring into a project as an editable page.

## 1.214.1

### Patch Changes

- 37d78af: Permission errors outside macOS privacy blocks (read-only folders, Linux, Windows) now point to file permissions instead of macOS privacy settings.

## 1.214.0

Releases up to this version were not recorded in this file.
