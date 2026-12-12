# Flex wrap

**Use when:** chips, tags, or adjacent controls have different natural widths and can flow onto the next line. Choose [Auto-fit grid](../auto-fit-grid/README.md) instead for regular aligned columns of equal-width cards.

```css
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
}
.tag { max-inline-size: 100%; overflow-wrap: anywhere; }
```

Use a gap instead of hard-coding extra spacing into each item. Let long labels wrap. Check that grouping continues to make sense on a second row and that controls keep adequate touch targets. Choose a different layout if wrapping would scatter a required action or hide what the row controls.

**Check:** translations, a single long item, keyboard focus order, and unusually narrow groups. [MDN flex-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-wrap).
