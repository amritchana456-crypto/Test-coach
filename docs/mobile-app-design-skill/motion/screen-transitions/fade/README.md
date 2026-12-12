# Fade

## In the clip
The next panel appears as the old one fades. Use for same-level content changes, such as switching between already-loaded Settings tabs.

## Apply it
A short opacity change is optional; show the actual new content and selected tab without waiting. Avoid duplicate focusable/announced content during a crossfade.

## How the motion works
Change opacity on the content panel, not the persistent tab bar. If keeping the old image for a crossfade, keep it as a noninteractive visual copy, not a second live tab panel. A fade-in alone is enough if overlap makes text hard to read. A built-in web starting point is the [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), with a normal switch where unavailable.

## Check
Switch rapidly, leave the panel, and test reduced motion; the selected state, content and focus must agree.

[Back to the screen-transition guide](../README.md).
