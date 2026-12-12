# Fluid type with clamp()

**Use when:** a headline should scale between a practical minimum and maximum. This is different from the general rule about choosing text units: it defines how the text moves between bounds.

```css
.page-title {
  font-size: clamp(1.75rem, 1.3rem + 2vw, 3rem);
  line-height: 1.15;
}
```

`clamp(min, preferred, max)`: the first value stops it shrinking too far; the second controls how it grows; the last limits the largest size. Use a user-relative component such as `rem`, not only `vw` for text. For core body text, try a stable `rem` size first. A formula with `rem` does not automatically pass zoom or text-sizing checks.

**Check:** use long titles, test 200% zoom and enlarged default font settings, and verify wrapping and controls without clipped text. Keep the final numbers dependent on the font and use. [MDN clamp()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp). [Back to typography](../README.md).
