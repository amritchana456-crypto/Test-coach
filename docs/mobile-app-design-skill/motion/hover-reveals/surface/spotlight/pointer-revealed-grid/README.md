# Pointer-revealed grid

A soft window of grid texture follows the pointer within a section. Unlike the [button spotlight](../README.md), it reveals pattern in a background without lighting or moving the actual control. Use as optional polish for pointer users on a sparse hero or launch panel. Avoid in settings, checkouts, and any area whose labels or actions depend on hover.

Use the [faded grid](../../../../../foundations/surface-texture/faded-grid/README.md) as the base. On fine-pointer hover, track local x/y on a decorative layer and set the radial mask's center there. The layer can't intercept taps; reset to a static quiet surface on exit. On touch, keyboard-only use, or reduced motion, keep a fixed fade or no texture. Don't require any pointer move to see content. Check the effect crossing text and buttons, pointer exit, scrolling, touch and keyboard use.

[Magic UI Interactive Grid Pattern](https://magicui.design/docs/components/interactive-grid-pattern) provides a related grid/mask reference, not the exact same interaction. [React Bits Dot Grid](https://reactbits.dev/backgrounds/dot-grid) moves dots and adds shockwaves; use as a comparison, not a requirement. No dependency is needed for a small mask effect.
