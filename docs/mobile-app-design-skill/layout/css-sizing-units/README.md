# CSS sizing units

Ask **what should this size follow?** Don't pick one unit for the whole app. This is for mobile web and PWAs, not a rule for native iOS or Android units.

| Unit | What it follows | Good starting use |
| --- | --- | --- |
| `px` | A fixed CSS size, not necessarily a physical screen pixel | A thin border, such as `1px`. Don't give a normal card a fixed width wider than its container. |
| `%` | A reference set by the property; for width, usually the containing block | A card that fills the available width of its container. |
| `vw` | The viewport width (`1vw` is 1% of it) | A deliberate viewport-relative effect. Don't use it for an ordinary card inside a padded column, or as the only unit for body text. `100vw` can also overflow on layouts with a classic scrollbar. |
| `em` | The element's font size for most properties; for `font-size` itself, its inherited font size | Button padding that grows with its label. Applying an `em` font-size repeatedly in nested elements can multiply the size. |
| `rem` | The root font size | Text and shared spacing. Keep the root at the browser default (or `100%`) so `rem` text can follow the user's default font size. |

These are five useful units, not all the units CSS has. CSS pixels still scale with browser zoom; the clip's user-setting example is a **default font-size change**, not page zoom.

## Fitness example: Today’s Workout card

Let the card fit its padded column on a small phone. Cap it so it doesn't stretch across a large display. Set the title in `rem`, let it wrap, and use `em` padding if the button should grow with its text.

```css
.workout-card {
  box-sizing: border-box;
  inline-size: min(100%, 36rem);
  margin-inline: auto;
  padding: 1rem;
  border: 1px solid currentColor;
}
.workout-card h2 { font-size: 1.25rem; }
.workout-card button { padding: .65em 1em; }
```

The `36rem` cap is an example, not a brand token or breakpoint. Let the card grow vertically. If it sits in a flex or grid item that refuses to shrink, check that item's minimum size and long unbroken text instead of hiding overflow.

## How to test

Check a narrow viewport and a few widths in between, then raise the browser's default font size and use page zoom separately. Try a long workout title and button label. The card should stay inside its parent without sideways scrolling, the title should wrap without clipping, and the button should remain readable and usable. Check [responsive layouts](../responsive-layouts/README.md) for when the layout itself should change and [typography](../../typography/README.md) for choosing text roles.

**Source:** CSS units clip shared by Amrit. The video compares a fixed-width card to parent- and viewport-relative widths (~0–23s) and contrasts nested `em` with root-based `rem` and browser font settings (~23–42s). The CSS above is an original example, not copied from the clip.

See [Smart widths for reading columns](smart-widths/README.md) for a width cap that also leaves room for side gutters.
