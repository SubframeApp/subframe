---
"@subframe/core": patch
---

Progress bars show up again on Tailwind v4, where they were 0px high. The fill now keeps the height it has in the design, so a bar whose track is taller than its fill draws the fill at its own height instead of stretching it.
