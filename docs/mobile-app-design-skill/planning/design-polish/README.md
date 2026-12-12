# Design polish: avoid generic UI

The “Removing AI Slop” clip is a useful before-and-after for one numeric entry screen. Borrow its clearer hierarchy and attention to exact control, not the assumption that dark mode, blur or a custom picker will improve every form.

1. **Name what should stand out.** On a number screen, a clear question, readable value and unit matter more than a random gradient, emoji, or decorative badge. Keep step context and the next action if they help people finish.
2. **Compare against the simplest working control.** Try a normal numeric field or existing shared component before adding a custom interaction. Reuse typography, spacing and states rather than styling each screen from scratch.
3. **Fix the rough edges.** Can someone pick an exact value without dragging? Does the label stay still as digits change? Are focus, error, and loading messages clear? For meaningfully different designs, show the user the useful alternatives and recommend one.
4. **Turn the effects off.** If the screen isn't clearer with no animation, fix layout and controls before adding motion. Then add only motion that explains a change or confirms a tap without slowing the task.

Case study: [ruler picker](../../forms/precision-slider/ruler-picker/README.md). Related: [component variants](../../foundations/component-variants/README.md), [motion timing](../../motion/timing/README.md), [UI states](../../feedback/ui-states/README.md).
