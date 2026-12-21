## Loops, backgrounds and shaders
Ambient motion must stay quiet, pausable and cheap, and must stop when nobody can see it.
- Motion that plays automatically for more than five seconds needs a way to pause it (WCAG 2.2.2): a pause control, or stop after a few cycles.
- Pause when off screen (IntersectionObserver) and when the tab is hidden (visibilitychange). Bound canvas pixel count and devicePixelRatio for the effect and target device; stop drawing when nothing changes. Resize backing buffers only when their dimensions change.
- Behind text, keep contrast with a scrim or overlay, and keep amplitude and speed low. Nothing may flash more than three times a second (WCAG 2.3.1).
- WebGL: create the context once, resize with the container, release it on unmount (WEBGL_lose_context) and handle context loss. Keep a static image as the fallback.
- Under reduced motion, render a single still frame.
Examples: https://www.subframe.com/motion/aurora-curtain?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/slipstream?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/meteors?utm_source=subframe-motion-mcp