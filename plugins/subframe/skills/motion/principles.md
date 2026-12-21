## Deciding what to animate
Animate only when motion answers a question, and spend less of it on things people do often.
- Motion should answer a question: where did this come from, did my action register, what changed, what can I do next. If it answers none, leave it out.
- How often an action happens sets the budget. Things done many times a session (typing, keyboard navigation, switching tabs, command menus) get little or no animation. Occasional actions (opening a menu, submitting a form) get short, quiet motion. Rare moments (first run, success, empty states) and marketing pages can be expressive.
- Keep one motion language per product: shared durations, curves and distances, so similar elements move the same way.
- Motion never blocks input, hides content until it finishes, or carries meaning on its own.
- Use the lightest tool that works: CSS transitions for state changes, CSS keyframes or the Web Animations API for loops, a spring library when motion follows a gesture or must be interruptible, canvas or WebGL only for effects the DOM can't draw.
Examples: https://www.subframe.com/motion/sliding-tabs?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/copy-button?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/like-burst?utm_source=subframe-motion-mcp