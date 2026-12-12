# Button interactions

Source: Faros Agency, “12 Creative Button Interactions,” in the video Amrit shared. The visual loop is a showcase, not a measured timing reference or proof of working async states. The table keeps the clip's groupings and sends variants to the existing pattern when the underlying job hasn't changed.

| In the clip | Pattern | Where it belongs |
| --- | --- | --- |
| Hover | Magnetic | [Magnetic button](../hover-reveals/surface/magnetic-button/README.md): small pointer-driven movement. |
| Hover | Liquid Fill | [Invert Reveal](../hover-reveals/surface/invert-reveal/liquid-fill/README.md): a wavy fill on the same button. |
| Hover | 3D Press | [3D Press](../button-press/3d-press/README.md): raised face compresses on press in the implementation. |
| Motion | Morphing | [In-place state transitions](../in-place-state-transitions/decorative-button-morph/README.md): pill and arrow can visually join without changing the action. |
| Motion | Elastic | [Elastic](../button-press/elastic/README.md): a small rebound, not a change of state by itself. |
| Motion | Border Chase | [Border Chase](../hover-reveals/surface/border-chase/README.md): a short moving edge highlight. |
| Reveal | Text Roll | [Text Roll](../hover-reveals/typography/text-roll/README.md): decorative moving text, with one accessible name. |
| Reveal | Ripple | [Ripple](../button-press/ripple/README.md): a spreading press cue, not success. |
| Reveal | Split Reveal | [Button Split Reveal](../hover-reveals/surface/button-split-reveal/README.md): the surface splits visually; there is still one action. |
| Feedback | Spotlight | [Button Spotlight](../hover-reveals/surface/spotlight/README.md): a pointer-following highlight, not task status. |
| Feedback | Progress Morph | [Button Progress Morph](../../preloaders/measurable-progress/button-progress-morph/README.md): switch to a real progress value in the same slot. |
| Feedback | Success Transition | [Success confirmation](../../feedback/success-confirmation/README.md): show a tick and clear result only after completion. |

## Pick one effect by asking what the user needs

- **Interested before a click?** Effects like Magnetic, Liquid Fill, Border Chase and Spotlight are optional pointer polish. Keep a legible no-hover state and a real button or link.
- **Did my tap land?** Give a quiet pressed state right away. Choose one of 3D Press, Elastic or Ripple, not all three. Handle activation with the native click pathway so users can cancel a press by releasing off target where appropriate. See [W3C Pointer Cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html).
- **Is it still working, done, or failed?** Keep the answer in the same area. Use a percent only if there is measured progress; otherwise label the wait. Keep error/retry visible, and confirm only after success. Never make a feature wait while an effect plays.
- **Test the boring version too.** Compare against a stable label, solid focus ring, and color-only press. Check touch, keyboard, repeated presses, failure, and [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

**Fitness example:** use a slight 3D press on **Start Workout** and navigate immediately. Use truthful **Sending… → Check-in sent** for the check-in, with a retry on failure. Don't add a wave, chase, bounce, and spotlight to each Log Set tap.

## Checked component catalogs

- [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) and [Progress](https://ui.shadcn.com/docs/components/base/progress) are the functional base; app code owns verification, error, and completion states.
- [Magic UI Ripple Button](https://magicui.design/docs/components/ripple-button) is a close visual reference for Ripple. [Border Beam](https://magicui.design/docs/components/border-beam) and [Magic Card](https://magicui.design/docs/components/magic-card) are examples to compare for edge and light effects.
- [React Bits Magnet](https://reactbits.dev/animations/magnet) is close to Magnetic; [Spotlight Card](https://reactbits.dev/components/spotlight-card) is related spotlight styling. Neither supplies the button's semantics or task state.
- Per-pattern notes say where plain CSS is enough; no components were installed or copied.
