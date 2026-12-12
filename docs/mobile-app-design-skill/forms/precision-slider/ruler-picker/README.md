# Ruler picker with a fixed marker

**Seen in the clip:** A plain age slider becomes a horizontal ruler that travels behind a fixed center marker. The large value and unit sit above it; the ticks snap to bounded steps. Later frames show digit blur and momentum. Those are optional effects, not evidence of better usability.

Use for a bounded value people benefit from feeling out, such as a filter range they want to explore. For an exact value the person already knows, such as their age, prefer direct number entry unless a tested picker works better. If offering the ruler, keep a way to type or tap to adjust without dragging. Don't silently answer with a demo default.

- Keep one numeric value; the selected tick, readout, editable input and any plus/minus controls agree. Mark meaningful intervals and label only enough of them to orient the user.
- With a scroll-based implementation, [CSS Scroll Snap](https://www.w3.org/TR/css-scroll-snap-1/) can center real ticks. Leave enough end space to reach both bounds and confirm the settled value matches the center marker. Snapping is visual alignment, not an accessible slider or validation by itself. Use native or tested input semantics where possible.
- Keep the number steady and readable: use tabular figures where supported and reserve width for the longest label. Try no blur or inertial throw first; never let momentum defeat precise stopping or delay saving. If you add motion, cancel it when the user changes direction and give a static reduced-motion option.
- Try reaching the exact same value with swipe, tap and keyboard; test the first and last ticks, rapid reversal, scroll conflicts, long units, and a real phone with a screen reader. Do not equate edited click effects with device haptics.

[shadcn/ui Slider](https://ui.shadcn.com/docs/components/base/slider) is a functional baseline, not a center-marker ruler. [React Bits Counter](https://reactbits.dev/components/counter) and [Magic UI Number Ticker](https://magicui.design/docs/components/number-ticker) animate numbers; they do not select values. See [slider guidance](../README.md) and [sliding numbers](../../../motion/in-place-state-transitions/sliding-number/README.md).
