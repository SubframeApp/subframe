# @subframe/core

## 1.157.0

### Minor Changes

- e592710: A corner class passed through `className` now replaces the component's own, whatever the corner is called in your theme. Before, `twClassNames` only recognized Tailwind's corner names, so a class such as `rounded-card` was kept next to the component's corner and could be ignored. A class of your own that starts with `rounded-` but doesn't set a corner now also replaces a corner class before it.

  `createTwClassNames` takes an optional second list with your theme's shadow class names, so that they are no longer mistaken for shadow colors. Code that passes only the list of fonts works as before.

## 1.156.1

### Patch Changes

- 5dee8f2: Progress bars show up again on Tailwind v4, where they were 0px high. The fill now keeps the height it has in the design, so a bar whose track is taller than its fill draws the fill at its own height instead of stretching it.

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
