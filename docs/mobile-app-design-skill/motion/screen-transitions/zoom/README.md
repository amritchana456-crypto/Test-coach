# Zoom

## In the clip
The next view grows into place. The clip suggests opening an item from a grid.

## Apply it
Scale lightly around the selected item's vicinity or use a cut. This differs from a shared element: zooming a whole view does not prove a specific object travels between two positions.

## How the motion works
Scale the entering view from slightly below its final scale toward 1; set [transform-origin](https://www.w3.org/TR/css-transforms-1/#transform-origin-property) near the tapped item's position within the transition layer. Scale that visual layer, not the full app chrome. If a distinct image must appear to travel from its grid slot to its detail slot, choose shared element instead.

## Check
Test narrow screens, no overlap or text blur, Back before settling, and a static alternative. Avoid full-screen zoom for frequent navigation.

[Back to the screen-transition guide](../README.md).
