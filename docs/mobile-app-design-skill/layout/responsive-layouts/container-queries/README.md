# Container queries

**Use when:** the same component needs different layouts depending on the width of its own slot. A card in a narrow pane and a card in a wide pane can be on the same screen. Viewport queries still serve whole-page layout.

```css
.card-slot { container-type: inline-size; }
.summary-card { display: grid; gap: .75rem; }
@container (min-width: 32rem) {
  .summary-card { grid-template-columns: 1fr 2fr; }
}
```

The query styles the **descendant** card according to the containing wrapper; don't try to query the same element's size to style itself. Start with a useful one-column default. Choose a threshold where content begins to fit side by side, not based on a phone model or the clip's screenshot width.

**Check:** place two instances side by side with different widths, drag a split-pane divider, enlarge text, and confirm the default layout still works on browsers without container queries. [MDN Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries).
