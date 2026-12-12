# Nested corner radius (concentric corners)

Use this measurement when a rounded object sits close to a matching corner of a rounded container, with the same inset along both sides of that corner. Example: a full-width button near the bottom corners of a card. It is not a new button type or a motion effect.

## Measure before changing anything

1. Read the actual rendered outer radius at the corner, then measure from the card's **outside border edge** to the child's **outside edge** along each side. In CSS, if the padding is measured from the inside of a 1px card border, include that border once. Add any extra gap; don't count it twice if you measured the full inset directly. Ignore decorative shadows and focus outlines.
2. If the two insets match and the corners are circular, subtract the inset from the outer radius. The two curves then share a center. A 12px card radius with a 1px border and 4px padding gives **12 − 1 − 4 = 7px**. With no border it gives **12 − 4 = 8px**. Copying 12px onto the inner element would not produce the same result.
3. Apply this only to the corners that visually pair. If the insets differ, do not average them and call the result concentric: adjust layout if appropriate, use separate horizontal and vertical radii if intentional, or keep the component's normal radius. With a wide inset, a standalone button or pill should usually keep its own shape.

## Web starting point

```css
.card {
  --outer-radius: 12px;
  --card-border: 1px;
  --card-padding: 4px;
  border: var(--card-border) solid currentColor;
  border-radius: var(--outer-radius);
  padding: var(--card-padding);
}
.card > .edge-aligned-button {
  /* Only pair the bottom corners in this layout. */
  border-bottom-left-radius: max(0px, calc(var(--outer-radius) - var(--card-border) - var(--card-padding)));
  border-bottom-right-radius: max(0px, calc(var(--outer-radius) - var(--card-border) - var(--card-padding)));
}
```

This assumes equal insets and no extra gap at those corners. The zero clamp prevents invalid radii; it is not a reason to square off every deeply inset control. Use existing design tokens where possible. Keep focus rings and touch targets intact. On native apps use the same geometry in the platform's layout units, not CSS pixel constants.

## What the clip adds

The clip first shows the shared-center geometry and why the border counts. For a wider inset it demonstrates a **visual preference**, not a CSS rule: stop shrinking at half the card radius, then return to the button's own radius as the shapes move apart. In its 12px example, that is a 6px floor and a return to the button's normal radius by a 24px inset. Use the normal component radius by default once the elements no longer look paired; don't hard-code the video's thresholds for every app.

## Agent check

Inspect the actual element bounds and corner values in the rendered UI. Record outer radius, border, edge-to-edge inset, resulting inner radius, and which corners were paired. Compare equal vs measured radii at narrow and wider sizes. If the border changes or the button moves away from the edge, measure again. Do not change the visual system just to match example numbers.

## References

- [W3C: CSS corner shaping](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) explains the radius at a box's own border and padding edges. A separately nested child still needs its own radius.
- [shadcn/ui Card](https://ui.shadcn.com/docs/components/card) and [theming](https://ui.shadcn.com/docs/theming) are component and token references, not an automatic nested-radius calculator.
- [Magic UI Border Beam](https://magicui.design/docs/components/border-beam) and [React Bits Spotlight Card](https://reactbits.dev/components/spotlight-card) are related visual references only. Their effects don't replace measuring the nested corners.

**Related:** [Continuous corners](../continuous-corners/README.md) changes the shape of the curve. The subtraction rule here assumes matching circular corners; check rendered spacing visually when either contour is continuous.
