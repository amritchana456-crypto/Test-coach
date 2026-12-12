# Flip

## In the clip
One face rotates away as the other face appears. Use for a genuine front/back or optional card detail, not as the main way through an app.

## Apply it
Treat it as one card with two views, not two simultaneously interactive layers. Provide a labeled button such as Show details and a direct no-motion swap.

## How the motion works
Use front and back faces with opposite starting [Y rotations](https://www.w3.org/TR/css-transforms-2/) and hide their mirrored backs. Rotate the visual wrapper between the faces; the inactive face must also be excluded from focus and assistive tech, not just visually turned away. Return focus to the toggle or a meaningful control on the newly active face as appropriate.

## Check
Check the hidden face has no focusable or announced duplicate controls. Check touch, keyboard and reduced motion; skip when reading is clearer with a disclosure.

[Back to the screen-transition guide](../README.md).
