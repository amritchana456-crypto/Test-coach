# Auto-fit grid

**Use when:** cards or tiles have equal priority and should form as many columns as fit. This is a more specific implementation of [responsive layouts](../README.md), not a replacement for deciding which content stays visible.

```css
.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 1rem;
}
.tile { min-inline-size: 0; overflow-wrap: anywhere; }
```

The inner `min()` lets a single track shrink below the preferred card width if it has to. The `12rem` value is an example; derive it from your longest realistic content. `auto-fit` collapses unused tracks so items can spread, whereas `auto-fill` can leave space for empty tracks. If a single tile grows too wide, constrain the group or choose the layout intentionally. Don't use visual reordering to disguise an incoherent source order.

**Check:** one tile, many tiles, long unbroken words and a parent narrower than 12rem. Verify sequence and keyboard order. [MDN repeat()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat).
