# Kinetic type

The AD HOUSE clip shows three ways to animate a short title. They are separate treatments, not steps to stack on one line.

- [Masked rise](masked-rise/README.md): reveal a title from below a hidden edge.
- [Scale falloff wave](scale-falloff-wave/README.md): move emphasis across letters already on screen.
- [Ease-curve underline](ease-curve-underline/README.md): draw a line under a readable word.

Start from the [type roles](../../typography/type-scale/README.md) and prefer a static heading for routine screens, instructions, or status. On a one-time intro or editorial screen, compare one effect with no animation. Keep the semantic heading complete and available immediately. Animated duplicates, if used, are decorative. Render readable text even if animation never initializes, and use the final static state when [reduced motion is requested](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion). Don't split words into letters when doing so breaks shaping, emoji, or wrapping; animate the whole word or title instead.

[shadcn/ui Typeset](https://ui.shadcn.com/docs/typeset) is a static typography reference. The variants link closer motion examples, not required dependencies. No footage or library code was copied.
