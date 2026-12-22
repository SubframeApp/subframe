---
"@subframe/core": minor
---

A corner class passed through `className` now replaces the component's own, whatever the corner is called in your theme. Before, `twClassNames` only recognized Tailwind's corner names, so a class such as `rounded-card` was kept next to the component's corner and could be ignored. A class of your own that starts with `rounded-` but doesn't set a corner now also replaces a corner class before it.

`createTwClassNames` takes an optional second list with your theme's shadow class names, so that they are no longer mistaken for shadow colors. Code that passes only the list of fonts works as before.
