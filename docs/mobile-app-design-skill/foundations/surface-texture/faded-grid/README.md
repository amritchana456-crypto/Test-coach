# Faded decorative grid

Use on a sparse welcome, empty state or announcement if a plain background needs depth. Do not apply across dense forms, feeds or all cards. The visible pattern can align with major content edges and fade at the edges; it is not the layout grid. Treat the clip's spacing and opacity as examples, not defaults.

Put the texture on a decorative layer behind content. On web, use two perpendicular CSS gradients for the grid and [a radial mask](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-image) that is opaque inside and transparent near the edges. Keep the unmasked base surface stable. Prefer no pattern if masking is unavailable and the raw texture competes with the content. [Magic UI Grid Pattern](https://magicui.design/docs/components/grid-pattern) demonstrates the closest static visual. See [clear space behind copy](../clear-space-mask/README.md) for the reverse fade.
