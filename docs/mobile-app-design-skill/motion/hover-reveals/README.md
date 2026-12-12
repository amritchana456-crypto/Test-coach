# Hover reveals

Source: Faros Agency, “12 Creative Hover Reveal Interactions,” UI Lab / 006. Sampling the visual loop identifies the twelve effects below; exact motion timings and production behaviors are not measured. This is a desktop pointer reference, not a list of must-have app gestures.

| Family | Pattern | What changes |
| --- | --- | --- |
| Image | [Curtain Reveal](image/curtain-reveal/README.md) | A single edge uncovers the image like a curtain. |
| Image | [Split Reveal](image/split-reveal/README.md) | Two panels open away from a seam. |
| Image | [Aperture Reveal](image/aperture-reveal/README.md) | A circular opening brings the underlying image into view. |
| Typography | [Text Roll](typography/text-roll/README.md) | One word moves out and another rolls into its place. |
| Typography | [Type Decode](typography/type-decode/README.md) | Scrambled characters resolve into the final word. |
| Typography | [Outline Fill](typography/outline-fill/README.md) | Outlined lettering fills into a solid word. |
| Surface | [Light Sweep](surface/light-sweep/README.md) | A bright band travels across the control surface. |
| Surface | [Border Draw](surface/border-draw/README.md) | A line traces the control perimeter. |
| Surface | [Invert Reveal](surface/invert-reveal/README.md) | A background fill moves across a button toward a contrasting finished state. |
| Depth | [Layer Lift](depth/layer-lift/README.md) | A flat tile separates into offset layers, creating height. |
| Depth | [Magnify](depth/magnify/README.md) | A local lens enlarges a portion under the pointer. |
| Depth | [Perspective Tilt](depth/perspective-tilt/README.md) | The tile rotates in 3D with the pointer. |

## Rules for the agent

- **Don't hide the job behind hover.** Render the real link/button, name, key content, and primary action in the default state. Hover only adds polish. On touch, use the normal tap to open content or perform the action; do not require a first tap to reveal essential information and a second to act.
- **Detect capability, not device name.** Gate decorative pointer effects with [hover and pointer capability](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover) (for example `@media (hover: hover) and (pointer: fine)` for the primary pointer). Test hybrid hardware rather than inferring hover from width. Give real controls visible keyboard focus independently. Don't make decorative cards tabbable.
- **Content is different from decoration.** If the design actually adds content on hover/focus (like a preview popover), follow [WCAG content on hover or focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html): manage dismissibility, pointer access to the new content, and persistence as applicable. Supply an explicit tap/keyboard alternative for meaningful previews. A decorative effect is not a Hover Card.
- **Make motion optional.** Provide a static or color-only alternative using [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion). Keep hit areas, labels and focus rings stable. Test leaving/re-entering quickly, touch, keyboard, and reduced motion. Compare with plain hover before keeping the effect.
- **Use one effect per moment.** On touch-first screens, keep interaction simple; borrow [button press](../button-press/README.md) for tactile feedback rather than porting pointer hover everywhere. A dashboard resource tile can use a subtle [Layer Lift](depth/layer-lift/README.md) on desktop with an ordinary tappable tile on phones. Avoid replaying decorative effects on frequent actions.

## Catalog checks

- [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card) and [Button](https://ui.shadcn.com/docs/components/base/button) are base structures, not the twelve effects. [Hover Card](https://ui.shadcn.com/docs/components/base/hover-card) is a different preview pattern, not a replacement for reveal styling or essential content.
- [Magic UI](https://magicui.design/docs/components) has close references for lens magnification and character scrambling, and adjacent border/shine/fill examples.
- [React Bits](https://reactbits.dev/get-started/index) has close references for decoded text and tilt. The layered Stack is inspiration, not an exact Layer Lift.
- Per-pattern pages mark partial matches and where plain CSS is a better fit. No third-party footage or code was copied, and no catalog component was installed.
