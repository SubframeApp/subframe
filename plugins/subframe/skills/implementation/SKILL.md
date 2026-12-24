---
name: implementation
description: "Get Subframe's guidance for implementing designs in a codebase: token and component ownership (Subframe sync or the app's own tokens and components), getting the code, and verifying the implementation against the design. Use this when implementing or updating a Subframe design in a codebase."
---

# Implementing Subframe designs in code

## Choose ownership

Inspect the app package's `.subframe/sync.json`, generated components, imports, and theme files.

- Configuration plus generated components used by the app means Subframe owns the theme and components. Build from those components; make visual changes and add missing components or tokens in Subframe.
- An established MUI, shadcn, or custom system without Subframe sync establishes codebase ownership. Treat the page as visual reference; use the app's components and tokens. Do not initialize Subframe without a decision to adopt it.
- For mixed ownership, follow the target screen's established boundary. Resolve project mismatches before syncing; ask only when ambiguity changes the implementation.

For bringing the app's design system into Subframe, read get_design_guidance's import topic.

## Retrieve only needed code

Fetch get_page_info once per page; use `files[].fileName` and `files[].contents`. Keep export defaults; editor metadata and node IDs are unnecessary. Resolve exported imports against local aliases. `On click` comments in the page code show where elements link. For links in shared navigation, read the page's layout component with get_component_info.

For Subframe-owned components, use `npx @subframe/cli@latest sync Button Alert` with the required names. Named sync includes dependencies and uploaded icons; inspect their changes. Avoid bare sync, which syncs everything. Refresh existing components only for a requested design update. Read local APIs instead of fetching component code already on disk.

## Setup when needed

Keep working installations. For adoption or recovery, work in the app package. Use existing CLI credentials; otherwise call generate_auth_token with the project's teamId from list_projects and pass SUBFRAME_AUTH_TOKEN through the command environment, never a file. CLI authentication is separate from MCP.

Adapt paths and options to the app:

`npx @subframe/cli@latest init --yes -p PROJECT_ID --dir ./src/ui --alias "@/ui/*" --css-type tailwind-v4 --css-path src/index.css --tailwind --install --no-sync --no-update-import-alias`

`--no-update-import-alias` keeps the alias stored on the Subframe project, which other codebases may use; pass `--update-import-alias` only when the user wants to change it for everyone.

Use `--css-type tailwind` for v3. Connect generated theme files to Tailwind; resolve aliases in TypeScript and the bundler. Load the fonts listed by list_fonts; init does not load them. Use search_docs for framework-specific failures.

## Implement the page

Preserve the app's routing, layout, and server/client conventions. Match variants, props, slots, and compound structure to component contracts. Use local asset conventions; preserve image crops and aspect ratios.

Leave generated component files untouched. Put custom logic in the component's `index.tsx` wrapper with `// @subframe/sync-disable` so sync preserves it; keep the generated component beside it. Merge updates manually into disabled files. Create a missing page-only uploaded icon module from get_icon_info rather than syncing the whole library.

Replace placeholders with real data. Replace each `On click` comment with the app's own route or overlay. Wire forms, dialogs, validation, and loading, empty, and error states. If the user supplies a prototype for behavior, read relevant files with read_prototype_file; translate its behavior without adopting its mock scaffold.

For motion, use search_motion_examples, get_motion_example, and get_motion_guidance.

## Verify and update

Compare the running app against screenshot_page at the same viewport, theme, content, and state. Check lower sections, responsive layouts, and interactions. Fix discrepancies and run relevant checks; report verification gaps.

For requested updates, sync affected components by name. Named sync writes those components, their dependencies, and their icons; it does not write theme files or the barrel. Refresh changed theme files with `npx @subframe/cli@latest init --yes --no-sync --no-install --no-tailwind`, reusing `.subframe/sync.json`.

Update the code to reflect what changed in the design since the version it was built from. `list_versions` finds that version from the commit time, and `get_changes` shows what changed since then. Keep code differences the design changes don't explain, as they're usually deliberate. Repeat verification.

Canvas and code have no automatic two-way sync: local edits do not flow back to the canvas, and canvas edits do not update implemented pages. CLI sync does not update pages; implement or copy them separately.