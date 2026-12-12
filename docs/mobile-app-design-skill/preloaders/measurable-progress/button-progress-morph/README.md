# Button Progress Morph

**Difference from the earlier [Live Download reference](../README.md):** the button keeps its wider slot and changes into a horizontal bar with a percentage, rather than contracting into a circular progress ring. Use it when the existing slot has room for a readable label and bar without moving nearby controls.

**Use and test:** acknowledge the request instantly without inventing a percent. Keep a stable bar and text during a measured transfer; when total work is unknown, show a pending label instead. If receipt reaches 100% before the file is saved, show Saving until saving succeeds. Test a stalled or failed transfer, retry, repeated clicks, keyboard focus, and no-morph reduced motion. Do not make cancel or retry depend on the decorative shape.

**Source:** Faros Agency button interaction reel. [shadcn/ui Progress](https://ui.shadcn.com/docs/components/base/progress) is a base for the bar, not a transfer implementation.
