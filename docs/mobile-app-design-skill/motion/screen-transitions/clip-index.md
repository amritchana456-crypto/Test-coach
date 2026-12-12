# Eight screen transitions in the reel

Source: the “Transition Styles” / Design Notes UI clip supplied by Amrit. All eight examples map to existing guides; no separate copies were added. The examples describe suggestive movement, not platform defaults, measured timing, or proof of working navigation. Each guide separates what the reel shows from a documented way to implement the effect.

| Clip type | What it does |
| --- | --- |
| [Slide](slide/README.md) | The destination moves in from an edge. Use for drilling into a secondary screen, such as selecting an exercise to see details. |
| [Fade](fade/README.md) | The next panel appears as the old one fades. Use for same-level content changes, such as switching between already-loaded Settings tabs. |
| [Zoom](zoom/README.md) | The next view grows into place. The clip suggests opening an item from a grid. |
| [Shared Element](shared-element/README.md) | A familiar object such as the tapped card or image keeps its visual identity as the detail view opens. |
| [Modal Sheet](../../interactions/modals/placement/bottom-sheet/README.md) | A temporary task rises from the bottom and is dismissed when finished. Reuse the bottom-sheet guide; modal behavior is separate from movement. |
| [Flip](flip/README.md) | One face rotates away as the other face appears. Use for a genuine front/back or optional card detail, not as the main way through an app. |
| [Circle Reveal](circle-reveal/README.md) | A circle spreads outward from the tapped control to reveal the destination. |
| [Card Stack](card-stack/README.md) | The former view looks recessed behind a new card, suggesting depth like layered sheets. |

**Decision:** first decide whether the action changes route, swaps a peer panel, exposes the back of the same card, or opens a temporary overlay. Pick a plain switch if it already makes the relationship clear. Animation should never delay action, focus, Back, or dismissal. For an item detail view, try a small slide that preserves the title, or a shared-title/card transition if it improves continuity. Keep repeated row actions as [in-place feedback](../in-place-state-transitions/README.md).

**Catalog check:** [shadcn/ui Drawer](https://ui.shadcn.com/docs/components/base/drawer) addresses sheet behavior. [Magic UI Blur Fade](https://magicui.design/docs/components/blur-fade) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are entry effects, not route transitions. [React Bits Stack](https://reactbits.dev/components/stack) is a visual reference only. Use existing navigation behavior plus CSS or a [Motion layout transition](https://motion.dev/docs/react-layout-animations) if an exact match is needed. No components were installed.
