---
"@subframe/cli": patch
---

The CLI now only installs or updates `@subframe/core` within version 1, so a future major release of `@subframe/core` can't be pulled into your project by `subframe sync` or `subframe init`. Projects already on a newer major are left as they are.
