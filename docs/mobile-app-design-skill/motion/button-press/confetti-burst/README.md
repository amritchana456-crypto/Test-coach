# Confetti burst on a confirmed toggle

**Observed:** The clip's visuals and narration show a CSS-only checkbox demo: small hidden particles start near the Like control, move outward with varied offsets and rotation, and fade. A reload gives a different arrangement in the demo. This is the animation behind the earlier “Like Burst” tile, not a new type of button or proof of a real saved like.

## Choose where it fits

Try a small burst for an occasional, low-stakes positive moment such as the first saved item or a completed milestone. A plain pressed state and immediate selected indicator are usually better for frequent likes. Never use a burst to imply that a server-side save worked before confirmation. If the action is optimistic, keep the state accurate and handle failure; delay celebration until it is confirmed. Don't celebrate undoing or removing the selection.

## Build the effect separately from the interaction

1. Keep a real labeled button with its pressed state or a real checkbox if that matches the actual control. Leave the hit area, focus and selected state stable. The clip needs no JavaScript for the visual demo, but real data, syncing, and failure handling are separate.
2. Use a small set of noninteractive, decorative particles. Start them near the icon, move and rotate them within a bounded local area, and fade them to zero. Hide them from assistive technology and pointer events. Avoid page overflow and overlap with essential text.
3. Start with fixed, **different** offsets per particle (e.g. by index), or no burst. Where supported, CSS [`random()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random) can vary distances and rotations without a JavaScript loop. Gate the actual property declaration with feature detection, and test the target browsers. The [CSS Values draft](https://drafts.csswg.org/css-values-5/#random) defines how values can be shared or varied; don't assume a new random value for each tap when the same elements are reused. The visual does not need to be unpredictable.
4. Skip particles with reduced motion. Check tap and keyboard activation, repeated off/on toggles, an unsupported browser, disabled/loading/failure states, and a narrow layout. In all cases the action and selected state remain available without animation.

**Reference check:** [shadcn/ui Toggle](https://ui.shadcn.com/docs/components/base/toggle) is a control base, [Magic UI Confetti](https://magicui.design/docs/components/confetti) is a different implementation to compare, and [React Bits Click Spark](https://reactbits.dev/animations/click-spark) acknowledges a click rather than confirming success. No dependency is required for the fallback.

See [button press](../README.md) for neutral tap feedback and [success confirmation](../../../feedback/success-confirmation/README.md) for confirmed outcomes.
