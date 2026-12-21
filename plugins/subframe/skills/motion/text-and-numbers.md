## Animated text and numbers
Animate words or lines rather than letters, keep text readable, and give numbers a stable width.
- Animate body text by line or word; save per-letter animation for short display headlines.
- Keep text selectable and readable mid-animation. Screen readers should hear the final text once: put an aria-label on the container and aria-hidden on split spans.
- Typewriter and streaming effects reveal whole words or chunks, and never make people wait for important content.
- Numbers use tabular figures (font-variant-numeric: tabular-nums) so the width doesn't jitter, animate from the previous value rather than from zero, and finish within about a second.
- Announce final values politely with aria-live, or not at all for tickers that change constantly.
Examples: https://www.subframe.com/motion/word-reveal?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/text-scramble?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/animated-number?utm_source=subframe-motion-mcp