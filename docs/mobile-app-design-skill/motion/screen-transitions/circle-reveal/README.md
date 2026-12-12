# Circle Reveal

## In the clip
A circle spreads outward from the tapped control to reveal the destination.

## Apply it
Visual variant of an [aperture mask](../../hover-reveals/image/aperture-reveal/README.md), but here the source is a real action and the destination is a view, not an image hover. Mask a temporary visual layer; keep actual controls, focus and navigation independent. Reserve for rare moments, not every route.

## How the motion works
Use a [circular clip](https://www.w3.org/TR/css-masking-1/#the-clip-path) on the entering visual layer. Convert the tap to coordinates relative to that layer; with keyboard activation use the trigger center. Grow the radius from zero to at least the distance to the farthest corner. Remove the mask when finished and skip if the origin isn't meaningful. The shrinking/growing circle changes visible area; zoom changes scale.

## Check
Check edge origins, large screens, dismiss/reverse mid-animation, keyboard entry (use the trigger center or skip), and direct reduced-motion navigation.

[Back to the screen-transition guide](../README.md).
