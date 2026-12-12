# Perspective Tilt

## What the clip shows
The tile rotates in 3D with the pointer.

## How to apply it
Keep the outer target fixed; apply a small bounded perspective transform to an inner decorative image. Reset on exit, cancel, or loss of hover. Do not tilt important labels or use device-orientation input for the mobile fallback.

## Checks
Check edge jitter, no text blur or hit-area movement, reduced motion, and that a touch user gets the same content without tilt.

## Component reference
[React Bits Tilted Card](https://reactbits.dev/components/tilted-card) is a close visual reference; [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card) can supply a stationary shell.

[Read the shared hover, touch and accessibility rules](../../README.md).
