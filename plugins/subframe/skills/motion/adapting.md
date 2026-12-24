## Adapting a library example to a project
Keep the example's motion mechanism, swap in the project's content, tokens and stack, and test the real states.
- Start from the example's adapt notes: keep the code that drives the motion and replace the demo content (copy, data, images, colours).
- Map colours, radii, shadows and fonts to the project's design tokens instead of keeping the demo palette. Keep the motion values unless the project already has its own motion language.
- Match the project's stack. If the example needs a package the project doesn't use, either add it or rewrite simple tweens as CSS transitions; don't add a library for one hover effect.
- Copy or replace every asset the example loads, and keep the license header.
- Keep its reduced-motion handling and keyboard behaviour, and expose the few values worth tuning (duration, colours, distances) as props.
- Test the real states: hover, press, focus, keyboard, reduced motion, small screens and a slow device.
Examples: https://www.subframe.com/motion/shimmer-button?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/notification-deck?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/slipstream?utm_source=subframe-motion-mcp