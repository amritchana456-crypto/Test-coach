# Precision slider

**Use when:** People need to sweep through a bounded range quickly, but sometimes need an exact number. Good fit: volume, zoom, or a filter limit. If people nearly always know the target and need it exactly, use a labeled number field or stepper first. If only a few named choices exist, show those choices instead.

## What the clip teaches

The Glide Studio volume example asks for exactly 40. The plain slider overshoots; the revised version adds three layers of control. These are parts of one pattern, not three separate components.

1. **Show the current value.** Put it close to the thumb while adjusting, where the finger won't cover it. Keep a readable value after release; use a fixed readout instead if the floating label clips at an edge. Show units when they matter.
2. **Snap where the steps help.** Use meaningful stops for quick adjustment, e.g. 5-point steps for a broad volume change. Draw only enough tick marks to orient the user. If the setting truly permits only multiples of five, every input must respect that rule.
3. **Offer exact control without dragging.** For a range that permits every integer, large, named minus/plus buttons can adjust by one; a labeled editable number field is better if users need to jump far. Example: drag near 40, tap minus from 41 to 40. A 5-point drag is optional, not an instruction to make 41 illegal.

## Implementation and checks

- Prefer a native range input or the project's accessible slider. Keep one shared numeric value and update the thumb, readout, buttons, and accessible value together. If using a 5-point drag and 1-point precision, don't set the entire control to `step=5`. Use a 1-point base and limit coarse rounding to the drag path if it tests well. Don't round an exact value on focus, release, or render. If reliable mixed steps aren't available, use 1-point steps throughout and keep the buttons.
- Give the range a label, a visible focus style and meaningful limits. Provide arrow-key adjustment and test Home/End on the chosen implementation. Name the buttons for the setting, e.g. “Decrease volume” and “Increase volume.” Give each a comfortable touch area. Don't make any number or action depend on hover or dragging; avoid a separate live announcement for every drag update.
- Try reaching 40 from 39 and 41 by touch, keyboard and screen reader, including use of the buttons without dragging. Check bounds, track taps, repeated taps, exact values after re-render, orientation/zoom, and whether the floating label stays readable at both ends. Test on a real phone with assistive technology before claiming support; custom slider gestures can be unreliable with touch screen readers.

## References

- [shadcn/ui Slider](https://ui.shadcn.com/docs/components/base/slider): functional starting point; add your own readout and fine controls.
- [React Bits Elastic Slider](https://reactbits.dev/components/elastic-slider): visual and motion reference, not a verified replacement for precise input or accessibility.
- [Magic UI catalog](https://magicui.design/docs/components): no matching editable precision slider verified; progress visuals don't replace inputs.
- [W3C Slider Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/): keyboard, value semantics and touch assistive technology caveats.

[Fixed-marker ruler picker](ruler-picker/README.md) is a separate visual and input variant. Prefer typing when the person already knows the exact value.

A [detent dial](detent-dial/README.md) is a rotary variant when the metaphor fits.
