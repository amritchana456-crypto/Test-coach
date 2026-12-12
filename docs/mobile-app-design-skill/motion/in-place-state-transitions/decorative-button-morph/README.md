# Decorative Button Morph

**Difference from [In-place state transitions](../README.md):** the Subscribe pill and arrow disk visually come together, but the action and status remain the same. A real state transition, by contrast, must show what actually happened.

**Use and test:** make the arrow decorative if it shares the Subscribe action. If it does something else, keep both controls separately named and focusable rather than merging their semantics. Keep the tap area fixed and activation immediate. Check rapid re-entry, keyboard focus, touch, and the static reduced-motion version.

**Source:** Faros Agency button interaction reel; a regular [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) is the base; the joining effect is visual only.
