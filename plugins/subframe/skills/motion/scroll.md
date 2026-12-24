## Scroll-triggered and scroll-linked motion
Reveal content as it arrives or tie progress to scroll position, but never take over scrolling.
- Distinguish scroll-triggered motion (plays once as an element enters the viewport) from scroll-linked motion (progress follows the scroll position).
- Use IntersectionObserver for triggers. For linked motion use CSS scroll-driven animations (animation-timeline: view() or scroll()) where supported, otherwise read scroll position once per frame in requestAnimationFrame.
- Never hijack scrolling: don't change wheel speed, snap people somewhere they didn't scroll, or hide content until an animation ends.
- Reveals play once per element by default, travel little (16–40 px) and finish quickly (300–500 ms).
- Pinned or sticky storytelling must stay readable and skippable, and fall back to a static layout under reduced motion.
Examples: https://www.subframe.com/motion/poem-scroll?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/folio-stack?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/scroll-window?utm_source=subframe-motion-mcp