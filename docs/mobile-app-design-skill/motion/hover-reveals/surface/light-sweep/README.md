# Light Sweep

## What the clip shows
A bright band travels across the control surface.

## How to apply it
Add one clipped pseudo-element with a soft gradient. Keep the button geometry and label stationary and readable. Use a single quick pass, not an infinite shimmer on repeated controls. Do not delay click or make pointer exit restart a loop.

## Checks
Check dark/light palettes, repeated entries, touch fallback, and that the sweep never makes the label unreadable.

## Component reference
[Magic UI Shimmer Button](https://magicui.design/docs/components/shimmer-button) is a related moving highlight, not an exact one-shot sweep; [Magic UI Magic Card](https://magicui.design/docs/components/magic-card) is a related hover glow. Preserve [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) behavior.

[Read the shared hover, touch and accessibility rules](../../README.md).
