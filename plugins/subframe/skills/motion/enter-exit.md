## Menus, dialogs, toasts and other transient UI
Grow from the trigger, move a little, fade with it, and leave faster than you arrived.
- Start from the cause: menus and popovers scale from their trigger (set transform-origin there); dialogs from slightly smaller with a fade; drawers and sheets slide from their edge; toasts from the edge they stack on.
- Keep distances small: 4–12 px of travel for menus and tooltips, scale from 0.95–0.98, never from 0.
- Pair opacity with a small move or scale; a fade alone feels flat and movement alone feels abrupt.
- Exits are quicker and simpler, and never delay returning focus.
- Keep the element mounted until its exit finishes (an exit-aware wrapper such as AnimatePresence, or the transitionend/animationend events), and manage focus: trap it in dialogs and return it to the trigger.
- Announce toasts through live regions mounted before the first toast: polite for status, assertive only for errors, never one inside the other. A region that mounts with its text already inside is often not read.
- When items are added or removed from a list, move the items around them with transforms (FLIP, or a layout animation such as motion's layout prop) so nothing jumps; animating height or grid rows forces layout on every frame.
- Tooltips wait 300–500 ms before showing, then appear without delay as the pointer moves to a neighbour.
Examples: https://www.subframe.com/motion/notification-deck?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/layered-menu?utm_source=subframe-motion-mcp, https://www.subframe.com/motion/spring-accordion?utm_source=subframe-motion-mcp