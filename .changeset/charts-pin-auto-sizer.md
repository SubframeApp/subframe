---
"@subframe/core": patch
---

Charts no longer render tiny inside a zoomed or scaled container. `react-virtualized-auto-sizer` is pinned to 1.0.25, because 1.0.26 mismeasured them.
