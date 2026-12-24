## Durations, curves and springs
Short, decelerating motion for UI; springs for gestures; linear only for constant-rate motion.
- Durations: hover, press and toggles 100–200 ms; tooltips, menus and popovers 150–250 ms; dialogs, drawers and toasts 200–350 ms; page-level transitions 300–500 ms. Larger elements and longer distances take longer.
- Exits run about a third faster than entrances; the user has already moved on.
- Curves: decelerating (ease-out) for things that enter or respond to input; ease-in-out for things travelling between two on-screen positions; linear only when the motion stands for time or constant speed (a hold-to-confirm fill, a marquee, a spinner). Plain ease-in makes entrances feel late.
- Prefer a deliberate custom curve to the default keywords, for example cubic-bezier(0.22, 1, 0.36, 1) for a strong ease-out.
- Use springs for motion driven by gestures or that can be interrupted mid-flight, since they keep their velocity. Describe them by perceived duration and bounce; keep bounce at 0 in product UI and at most about 0.25 for playful or physical moments.
- Stagger lists by 20–60 ms per item and keep the whole sequence under about 500 ms; stagger only what is visible.
Examples: https://www.subframe.com/motion/hold-to-confirm?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/sliding-number?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/animated-group?utm_source=subframe-motion-mcp