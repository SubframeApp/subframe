---
"@subframe/cli": patch
---

When the package manager used to install dependencies isn't installed, the CLI now says which one to install instead of failing with `spawn pnpm ENOENT`.
