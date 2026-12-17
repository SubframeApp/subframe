import path from "node:path"

// HACK: the point of this is to tell vite that @subframe/core can just use the dist/esm/index.mjs file instead of
// loading the 1000s of files on every load in dev, except tw-classnames which cli and tests load without React.
export const subframeCoreAlias = [
  {
    find: /^@subframe\/core\/tw-classnames$/,
    replacement: path.resolve(import.meta.dirname, "../subframe-core/dist/esm/lib/tw-classnames.mjs"),
  },
  {
    find: /^@subframe\/core\/package\.json$/,
    replacement: path.resolve(import.meta.dirname, "../subframe-core/package.json"),
  },
  {
    find: "@subframe/core",
    replacement: path.resolve(import.meta.dirname, "../subframe-core/dist/esm/index.mjs"),
  },
]
