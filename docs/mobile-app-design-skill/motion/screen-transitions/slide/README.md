# Slide

## In the clip
The destination moves in from an edge. Use for drilling into a secondary screen, such as selecting an exercise to see details.

## Apply it
Match the navigation direction to platform conventions and use the inverse on Back when appropriate, including right-to-left layouts. Keep headers or other persistent landmarks steady if they are shared.

## How the motion works
Animate the entering panel from an inline-edge offset to its natural position using [translation](https://www.w3.org/TR/css-transforms-1/#transform-functions). If an outgoing panel also moves, it is decoration after the route has changed. Clip overflow on the transition wrapper, not on the document, so the move doesn't create a horizontal scrollbar. Back can reverse direction; don't force that direction on peers or unrelated destinations.

## Check
Back mid-transition, double tap, RTL layout, and reduced motion. Prefer an instant update when direction adds nothing.

[Back to the screen-transition guide](../README.md).
