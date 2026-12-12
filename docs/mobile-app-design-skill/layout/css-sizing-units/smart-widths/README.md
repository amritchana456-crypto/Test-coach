# Smart widths for reading columns

**Difference from [CSS sizing units](../README.md):** choose a width that both leaves narrow-screen gutters and caps wide-screen line length. Margins center the column.

```css
.reading-column {
  box-sizing: border-box;
  inline-size: min(calc(100% - 2rem), 65ch);
  margin-inline: auto;
  overflow-wrap: anywhere;
}
```

The remaining space gives roughly 1rem per side in a normally sized parent. Use a parent padding approach or trim the gutter if this sits inside very narrow panels; avoid double gutters. `ch` is based on the font's zero glyph, not a count of the actual characters on every line. `65ch` is a readable starting probe for prose, not a universal cap for forms, cards, charts or tables.

**Check:** title and body measure with the real font, zoom, links or long strings, and narrow containers. See [WCAG Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) for the applicable requirements and exceptions.
