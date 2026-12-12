# Decorative shader surfaces

The opening clip shows two appearances: a softly changing colored orb and a metal-like reflective backdrop. Both are decoration, not a live status, assistant listening indicator, loading meter, or a transition between screens. Try a still gradient first; a moving treatment can fit an occasional brand panel, not every card or screen. Keep text on a stable, legible layer. Freeze or remove motion when reduced motion is requested, stop offscreen rendering, and keep a static fallback on unsupported or slow devices. Compare scrolling and touch responsiveness with the effect off before keeping it.

Visual references: [SmoothUI Orb](https://smoothui.dev/docs/components/orb), [SmoothUI Liquid Metal](https://smoothui.dev/docs/components/liquid-metal), [React Bits Orb](https://reactbits.dev/backgrounds/orb). Reuse [surface texture checks](../README.md) rather than adopting a new visual effect by default.
