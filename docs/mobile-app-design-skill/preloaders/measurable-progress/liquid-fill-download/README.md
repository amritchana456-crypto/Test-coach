# Liquid-fill download control

**Observed:** GT Media, UI 023, “Download Button v1.” Two round controls illustrate independent runs: an arrow becomes a percent with liquid rising inside the circle, then one run shows “Saved” and a check while the other shows “Failed” and a cross. The visible JavaScript animates to preset targets and uses a timer, so this is a staged visual comparison, not a real transfer. No reel code was copied.

**Difference from existing patterns:** [Live Download](../README.md) shows a ring around a percentage and [Button Progress Morph](../button-progress-morph/README.md) uses a bar. This fills the interior of a circular control and explicitly illustrates both outcomes. It is not [Liquid Fill hover](../../../motion/hover-reveals/surface/invert-reveal/liquid-fill/README.md), which has no connection to progress.

## Instructions

1. Keep the action in one stable slot: **Download → Downloading (measured %) → Saving if applicable → Saved or Failed**. Add retry or recovery to the failed state. In a real app a single item follows one confirmed outcome, not the two demo buttons.
2. Drive the fill height from real measured work. When the total is unknown, show “Downloading…” without a fabricated fraction. Don't confuse transfer completion with a saved file. If the browser only started the handoff and the app can't verify final storage, say “Download started,” not “Saved to your device.”
3. Clip a decorative surface to the circle and put the moving wave on its edge if useful. Keep the surface out of the accessibility tree and the actual number or status readable regardless of fill height or color. Stop the wave on completion, failure and cancellation; reduced motion uses static fill or text. Don't use color or a shake alone for outcomes.
4. Use labeled, accessible progress (e.g. [native progress](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress)), not a changing screen-reader announcement for every percentage. Keep important status text visible, with a meaningful announcement when the result changes. [W3C Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
5. Prevent duplicate starts, cancel or ignore stale attempts, and make retry behavior explicit. If using a plain export or Save action instead of download, name the action and final state accurately.

**Acceptance checks:** test known and unknown totals, cached completion, a stall, interruption, cancellation and retry, transfer at 100% but final save failure, and reduced motion. Verify the fill does not cover labels/focus and that the same information is available without color or animation.

**Catalog check:** [shadcn/ui Progress](https://ui.shadcn.com/docs/components/base/progress) is a functional indicator primitive. [Magic UI Animated Circular Progress Bar](https://magicui.design/docs/components/animated-circular-progress-bar) is an adjacent ring reference, not a liquid fill. [React Bits Pro Radial Liquid](https://pro.reactbits.dev/docs/components/radial-liquid) is a related paid visual effect, not a free download control. No verified free drop-in match for the complete stateful design.
