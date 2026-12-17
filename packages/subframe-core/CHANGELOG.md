# @subframe/core

## 1.156.0

### Minor Changes

- b03274e: Added the `FeatherScanSquare`, `SubframeBorderWidth` and `SubframeCircleGrid` icons.

### Patch Changes

- b03274e: Charts no longer render tiny inside a zoomed or scaled container. `react-virtualized-auto-sizer` is pinned to 1.0.25, because 1.0.26 mismeasured them.
- b03274e: Building an app that imports icons from `@subframe/core` no longer prints warnings about dropped side-effect imports.
- b03274e: `@subframe/core` is now MIT licensed, with third-party notices included.
- b03274e: Apps that import one icon or component from `@subframe/core` now bundle only what they import, not every icon in the package. The default export is deprecated: use `import * as SubframeCore from "@subframe/core"` or named imports.
- b03274e: Raised the `tailwind-merge` dependency to `^2.6.1`.
- b03274e: Projects that type-check library declarations (`skipLibCheck: false`) no longer get a TS2686 error from `createTwClassNames`.

Releases up to and including 1.155.0 have no changelog. Entries start with the first release made from this repository.
