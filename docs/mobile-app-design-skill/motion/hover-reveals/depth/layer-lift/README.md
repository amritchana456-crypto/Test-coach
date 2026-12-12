# Layer Lift

## What the clip shows
A flat tile separates into offset layers, creating height.

## How to apply it
Use on a sparse thumbnail or group of cards, not on dense workout rows. Animate only decorative layers or an inner visual; keep the outer target fixed. Reuse an existing elevation style rather than adding unrelated shadows.

## Checks
Check no overlap of nearby text/actions, stable target during rapid pointer movement, and a flat visible equivalent on touch.

## Component reference
[React Bits Stack](https://reactbits.dev/components/stack) is an adjacent layered composition, not the same hover behavior; [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card) provides the stable outer shell.

[Read the shared hover, touch and accessibility rules](../../README.md).
