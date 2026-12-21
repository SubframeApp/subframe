## Reduced motion and inclusive motion
Honour reduced motion by simplifying movement, keep every state reachable without animation, and avoid triggers for vestibular disorders.
- Respect prefers-reduced-motion, and listen for changes at runtime with matchMedia. Replace large movement (parallax, zooms, slides across the screen, spinning) with fades or instant changes, but keep essential feedback such as state changes and progress.
- The final state must be reachable and understandable without the animation; motion never carries meaning on its own.
- Avoid large-scale zooms, parallax, spinning and background motion behind reading content, which can trigger vestibular symptoms.
- Auto-moving content longer than five seconds needs a pause control, and nothing flashes more than three times a second.
- Keyboard actions shouldn't wait for animations; most keyboard-driven changes should apply instantly.
Examples: https://www.subframe.com/motion/hold-to-confirm?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/spring-accordion?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/aurora-curtain?utm_source=subframe-motion-mcp