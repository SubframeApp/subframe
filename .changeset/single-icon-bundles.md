---
"@subframe/core": patch
---

Apps that import one icon or component from `@subframe/core` now bundle only what they import, not every icon in the package. The default export is deprecated: use `import * as SubframeCore from "@subframe/core"` or named imports.
