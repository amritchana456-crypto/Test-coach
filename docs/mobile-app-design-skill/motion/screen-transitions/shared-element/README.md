# Shared Element

## In the clip
A familiar object such as the tapped card or image keeps its visual identity as the detail view opens.

## Apply it
This extends the existing screen-transition rule about keeping an anchor. Use a stable ID for the same object; if matching is unavailable, skip rather than animating between unrelated cards. On the web consider [Motion layoutId](https://motion.dev/docs/react-layout-animations) or [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using) with feature detection and a normal navigation fallback.

## How the motion works
Match one element in the two layouts by item identity. Measure or let the library capture the old and new bounds, then interpolate location and size as the rest switches independently. With [Motion](https://motion.dev/docs/react-layout-animations) use the same unique `layoutId` for the two appearances of that element. If either endpoint is missing, use a plain transition. Keep only the real destination interactive.

## Check
Open different cards quickly, return to the same scroll position, test images that load late, and don't expose duplicate interactive copies.

[Back to the screen-transition guide](../README.md).
