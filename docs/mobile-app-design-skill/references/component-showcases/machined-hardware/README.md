# Machined hardware UI: nine controls

Source: supplied clip 1000085500.mp4. The audio names nine examples; frames show the state changes. The on-screen code has not been verified or copied. This is a design reference, not evidence that the underlying actions work.

| Clip example | Skill placement and practical lesson |
| --- | --- |
| 0:00 Flip-Guard Deploy | [Guarded action](../../../interactions/guarded-action/README.md): opening the cover only prepares the action; executing it is separate. |
| 0:04 Detent Value Control | [Detent dial](../../../forms/precision-slider/detent-dial/README.md): round zoom adjustment with readable value and exact controls. |
| 0:07 Interlocking Tab Bar | [Tabs](../../../interactions/tabs/README.md), hardware styling: selected segment looks pressed instead of moving a highlight across the group. Keep selection, focus and actual panel distinct. |
| 0:11 Slot-Load Upload | [Staged upload](../../../preloaders/measurable-progress/staged-upload/README.md), file-slot styling: distinguish picked, syncing and stored. Keep the filename visible; use a clear label like Remove file instead of Eject when appropriate. A slot animation doesn't measure transfer. |
| 0:14 Rocker Toggle | [Rocker switch](../../../interactions/switches/rocker-toggle/README.md): one setting and one real switch; the visual position reinforces state. |
| 0:16 Hold-to-Delete | [Hold to confirm](../../../interactions/hold-to-confirm/README.md), gauge variant: the needle shows hold progress, not deletion. Make early release cancel; preserve a visible tap/keyboard confirmation. |
| 0:20 Precision Range Slider | [Precision slider](../../../forms/precision-slider/README.md), touch variant: track, tick marks and percentage readout. The clip shows one thumb, so don't treat it as a dual-endpoint control. |
| 0:24 Copy Key | [Clipboard copy](../../../feedback/clipboard-copy/README.md), separate local readout: the Copy key stays labeled, while the nearby display says Copied only after the write succeeds. |
| 0:26 Rail-Slide Search | [Expandable search](../../../interactions/search/expandable-search/README.md), rail styling: a key-shaped trigger reveals an input and submit key. Keep a visible Search control on touch and keep the field open when search is the primary job. A shortcut label doesn't make it a command palette. |

**Apply the metaphor only when it clarifies the action.** A pressed segment, indexed dial, or physical guard can cue behavior. Texture, LEDs and dramatic depth are optional; leave room for readable state labels, touch, focus and reduced motion. Compare with plain controls before recommending a hardware look across an app.

**Catalog check:** Use [shadcn/ui Tabs](https://ui.shadcn.com/docs/components/base/tabs), [Switch](https://ui.shadcn.com/docs/components/base/switch), [Slider](https://ui.shadcn.com/docs/components/base/slider) and [Input Group](https://ui.shadcn.com/docs/components/base/input-group) as behavior or layout references. [Magic UI Number Ticker](https://magicui.design/docs/components/number-ticker) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are related visuals only; neither implements precision, state, or actual progress. No code or asset was adopted.
