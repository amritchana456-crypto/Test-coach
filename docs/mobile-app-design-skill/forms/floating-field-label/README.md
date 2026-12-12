# Floating field label

The label moves above the text and a focus line reveals from the center. Use one real [associated label](https://www.w3.org/WAI/tutorials/forms/labels/). Keep it readable after typing, on blur with a value, and when autofill supplies the text. Do not treat the placeholder as a replacement. Reserve room for the label rather than shrinking it into unreadability. Make error and focus states distinct without relying only on the line animation. Compare against a plain label above the field. Test empty, filled, autofilled, invalid, zoom and keyboard states.

## Center-out focus line

The “Your inputs look basic” clip shows the implementation idea for the same effect: position a thin decorative line at the bottom of the field wrapper, give it its final width immediately, and use centered `scaleX(0)` → `scaleX(1)` when the wrapper gains focus. This expands from both ends of the center instead of drawing left to right. The clip's 2 px line and label offsets are examples.

**Original CSS example** for a wrapper with one input. This adds only the line; keep the existing label and focus outline. If the wrapper contains other controls, use `:has(input:focus)` with a suitable fallback, or a separate input wrapper, if the line should follow the input rather than all descendants.

```css
.field {
  position: relative;
}
.field::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  block-size: 0.125rem;
  background: var(--field-focus, currentColor);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 160ms ease-out;
  pointer-events: none;
}
.field:focus-within::after {
  transform: scaleX(1);
}
@media (prefers-reduced-motion: reduce) {
  .field::after { transition: none; }
}
```

**Keep the conditions separate:** the line follows focus; the label stays raised on focus **or when the field contains a value**, including autofill. When someone tabs away from a filled field, the line can retract but the label must not drop onto the value. The line is optional and should never delay feedback, move the layout, or obscure error text.

References: [CSS focus-within](https://www.w3.org/TR/selectors-4/#the-focus-within-pseudo), [CSS transforms](https://www.w3.org/TR/css-transforms-1/#transform-origin-property), and [shadcn/ui Field](https://ui.shadcn.com/docs/components/base/field). [Magic UI Search Input](https://magicui.design/blog/search-input-with-icon) is a related field treatment; [React Bits Animated Content](https://reactbits.dev/animations/animated-content) is visual inspiration, not label or focus behavior. No effect library required.
