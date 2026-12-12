# Three-state thumb switch (Material-inspired)

**Source:** supplied clip 1000085504.mp4, narration checked against the enlarged visuals and CSS slide. It compares a one-size knob with a Material-style knob that changes size. The visual reads **52 × 32** for the track, not 32 × 32 as the automatic transcript suggested. Treat these as example web CSS dimensions, not universal Android requirements. See [Google's Android Switch documentation](https://developer.android.com/develop/ui/compose/components/switch) for native usage.

## What changes and why

| State | Visual in the clip | What the person should know |
| --- | --- | --- |
| Off at rest | 52 × 32 track, quiet background, 2 px outline, 16 px thumb at the start | The preference is off without relying on color. |
| On at rest | Filled track, 24 px thumb at the end, optional check | The preference is on; position, size and check reinforce the fill. |
| Held down (from either state) | Thumb temporarily grows to 28 px around its current side | The control noticed the press. This is **not** a third saved state. |
| Release / cancellation | Thumb settles to the size of the actual On or Off state | Activate only on the control's normal click or keyboard action. A cancelled press leaves the value unchanged. |

## Code shown versus what we ship

The clip shows **CSS fragments**, not a full HTML file. The relevant selectors are `.switch:has(:checked)::after` (on thumb), `.switch:active::after` (held thumb) and `.switch:has(:checked):active::after` (adjust the held thumb's position on the on side). The visible slide sets the on thumb's left inset to 24 px and shows pressed insets of 2 px on the off side and 22 px on the on side. Those values depend on the exact geometry and direction. The clip suggests slight easing overshoot but does not show a complete transition recipe or a reuse license.

[Open the original standalone HTML example](demo.html). It uses the same state logic with native checkbox selectors and logical CSS positioning (supports direction changes) rather than needing `:has()`. There is no JavaScript, dependency, remote asset, or persistence. It includes an off switch, on switch and disabled example. No third-party source is included.

## Implementation decisions

1. **Keep the hit area fixed.** Enlarge the visible thumb, not the row or touch target. The demo has a compact pill inside a full-row target at least 56 CSS px high. The fixed track should not jiggle or shift neighboring text.
2. **Use one real switch.** A native labeled checkbox with switch semantics gives the demo a real binary state and Space behavior. Keep the name stable, e.g. “Sound effects” whether on or off. Hide the decorative check from assistive technology; the switch already exposes state. Provide a visible keyboard focus ring and clear disabled styling. [W3C switch with native checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/switch/examples/switch-checkbox/).
3. **Separate press from persistence.** Grow the thumb on pointer down without saving anything. Let click/Space toggle once; don't add a second pointerup write. In a real app, a pressed effect isn't proof of saving. Use the existing save flow, surface failure, and restore the last confirmed state if a change is rejected. Don't use a switch for actions that open a screen, purchase something, or replace a meaningful confirmation.
4. **Tune for clarity, not bounce.** Compare instant state feedback with a brief settle. The demo uses a small position overshoot, not a hard timing target. In reduced motion, skip travel and thumb swell animation; keep a static press cue and clear endpoints. In forced colors, check that outlines, focus and position still carry state. [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion).
5. **Choose by context.** Use this on an everyday preference where a state change benefits from tactile feedback. Use a plain platform switch when it already does the job. The adjacent rocker pattern is a different appearance, not an extra mode.

**Verified in Chromium:** touch at 320 and 390 CSS px; Space toggles and focus is visible; thumb sizes 16/24/28; release outside cancels; reduced motion removes the growth; forced-colors operation and disabled state. Recheck with screen readers, real devices and the app's save flow before shipping.

**Catalog check:** [shadcn/ui Switch](https://ui.shadcn.com/docs/components/base/switch) is a suitable behavior primitive. [Magic UI Animated Theme Toggler](https://magicui.design/docs/components/animated-theme-toggler) is a theme action, not the same switch. [React Bits Squish Switch](https://reactbits.dev/c/micro/squish-switch) is a related but distinct movement and is not required.
