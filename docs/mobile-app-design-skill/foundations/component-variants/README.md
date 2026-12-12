# Reusable components: variants are not states

In the “Grids & Components” image set from uiuxaadi, one button is shown in default, hover, pressed, and disabled versions. Designers can draw those as variants in a design tool. In code, keep **what the designer chooses** separate from **what the user or app is doing**.

| Layer | Button example | How to apply |
| --- | --- | --- |
| Component | Run report button | Use the existing button primitive with its focus and keyboard behavior. Reuse it for other actions with the same interaction contract. |
| Design variant | Primary, secondary; compact or regular | Choose explicit style options only when the design system needs them. Use existing color and spacing tokens. |
| Runtime state | Hover, focused, pressed, disabled, busy | Derive it from interaction or real app status, not from a style option chosen per screen. Hover is optional on touch; keyboard focus needs its own visible state. |

**Example:** “Run report” stays a primary button. Once the request starts, it can read “Running…” and prevent double submission. When it finishes, the UI shows the result or a retry. Don't ship a second visual-only button that looks disabled but still fires. A momentary press is also different from a persistent on/off choice; expose a pressed state to assistive technology only for an actual toggle button, not for each pointer press.

**Agent workflow:** Find the existing component and its supported variants first. Reuse an exact match. For a meaningful style difference that keeps the same behavior, add a named variant instead of copying the component. If behavior changes (a link navigates, a switch changes an on/off setting, or a split button offers two actions), choose the matching primitive rather than disguising it as a purely visual variant. Check state combinations with long labels, zoom, touch, keyboard, and reduced motion. Do not make a new version just to hardcode one screen's padding.

**References:** [W3C button guidance](https://www.w3.org/WAI/ARIA/apg/patterns/button/) and [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button). [Magic UI Ripple Button](https://magicui.design/docs/components/ripple-button) and [React Bits Click Spark](https://reactbits.dev/animations/click-spark) are optional press effects, not state management. See the [UI states checklist](../../feedback/ui-states/README.md) for whole-screen loading, error and recovery.
