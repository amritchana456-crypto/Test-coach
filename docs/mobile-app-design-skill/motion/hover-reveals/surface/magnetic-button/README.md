# Magnetic button

## In the clip
In Magnetic, the visible button face pulls a little toward the pointer.

## Instructions for the agent
Keep the actual hit area and focus ring fixed. Move only an inner decorative face by a small, bounded distance on a pointer that can hover. Reset on leave, cancel, or blur. Compare against a simple highlight; skip on primary mobile actions.

## Checks
Check near-edge pointer jitter and click release, fast exit, touch without hover, and reduced motion. A click target must never chase the user.

## Component reference
[React Bits Magnet](https://reactbits.dev/animations/magnet) is a close mechanical reference; its wrapper is not a substitute for a stable button. This is unrelated to snapping a tile into a grid.

[See the complete button interaction reference](../../../button-interactions/README.md).
