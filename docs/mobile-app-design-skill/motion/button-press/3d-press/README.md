# 3D Press

## In the clip
The clip shows a raised face and darker base; the depth flattens under press.

## Instructions for the agent
Use a fixed outer button and move its inner face slightly toward the base during the pressed state. On release restore depth; handle cancel without activation. Trigger real actions through the native button, not on pointer-down or after the animation.

## Checks
Tap, hold and slide off before release; test the keyboard and make sure the visible state resets without shifting adjacent layout. In reduced motion, use color or shadow only.

## Component reference
[shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) is the base; the depth effect needs a small CSS layer, not a separate library.

[See the complete button interaction reference](../../button-interactions/README.md).
