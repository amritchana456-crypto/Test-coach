# Button Spotlight

## In the clip
A local patch of light follows the pointer inside an Explore button. It is pointer feedback, not confirmation of success.

## Instructions for the agent
Clip a soft radial gradient to a decorative inner surface and keep the hit area, content and border stationary. On pointer exit, remove the effect; on touch use a fixed pressed color. Don't let it obscure the label, and prefer plain CSS over a new dependency for a small button.

## Checks
Check legibility at every cursor position, repeated entry/exit and reduced motion. Keep focus and touched states visible without a moving highlight.

## Component reference
[Magic UI Magic Card](https://magicui.design/docs/components/magic-card) and [React Bits Spotlight Card](https://reactbits.dev/components/spotlight-card) are related pointer-glow visuals, not button behavior. Contrast with a pre-timed [Light Sweep](../light-sweep/README.md).

[See the complete button interaction reference](../../../button-interactions/README.md).

The [pointer-revealed grid](pointer-revealed-grid/README.md) reveals a background pattern instead of lighting the button.
