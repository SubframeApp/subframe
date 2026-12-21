## Hover, press, focus and state changes
Respond within a frame or two, animate the indicator rather than the whole control, and show progress for anything slow.
- Hover: 100–150 ms changes of colour, shadow or opacity, without shifting layout. Gate hover-only effects behind @media (hover: hover) so touch devices don't get stuck states.
- Press: respond within about 100 ms, for example scale to 0.96–0.98 or darken, and spring back on release.
- Focus: always visible, and not slowly animated.
- State changes (toggle, select, check): animate the indicator — the thumb, the check mark, the underline — in under 200 ms.
- Waiting: show a pending state within about 100 ms of input, show progress for work over about a second, and delay spinners by about 300 ms so fast responses don't flash them.
- Errors get a brief, specific signal (a short shake of at most about 300 ms, always with a text message); success can be a short check or draw.
Examples: https://www.subframe.com/motion/press-depth?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/loading-button?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/optic-toggle?utm_source=subframe-motion-mcp