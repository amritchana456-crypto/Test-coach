# Dark surfaces with local accents

**Observed:** One image uses consistent dark icon tiles with separate localized glows. The other shows neutral dark controls and cards, vivid media, and a small set of active accents. Treat these as style references, not brand colors to copy.

**Agent:** Keep the base surface, borders, type and icon geometry consistent. Put bright color in one deliberate target or in the media itself. Keep action accents and semantic status colors distinct, following [UI color roles](../ui-color-roles/README.md). Provide clear visible labels for unfamiliar icons and don't put a glow behind essential text. Decorative icon glows are not selected, pending, or keyboard focus states. Use distinct real focus styling. On Today’s Workout, keep row controls neutral and reserve the accent for Start Workout or a genuinely selected control, not both a strong glow and a gradient on every tile.

**Check:** compare with a no-glow baseline at small widths and low brightness. Verify actual foreground/background contrast, readability without color, button focus, and color consistency with user-provided artwork. [Magic UI Magic Card](https://magicui.design/docs/components/magic-card) and [React Bits Spotlight Card](https://reactbits.dev/components/spotlight-card) are optional visual inspiration, not targets to require on touch.
