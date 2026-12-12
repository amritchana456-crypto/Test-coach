# Continuous corners (corner smoothing)

**Observed in the clip:** The Adhowk example compares a standard rounded rectangle with one whose straight edges blend more gradually into the curve. A standard circular corner can already meet the straight edge tangentially; what changes abruptly there is the amount of curvature, not the edge direction. A continuous corner gives a softer silhouette without simply raising the radius.

**Not a duplicate:** [Nested corner radius](../nested-corner-radius/README.md) measures the relationship between two circular outlines (container radius minus inset). Continuous corners change the curve of a single outline. Use both checks when needed, but the circular formula alone does not ensure a constant gap for smoothed shapes.

## Where it fits

Compare it on a prominent card, decorative tile, or image frame whose shape is easy to see. Keep ordinary rounded corners if the app already has a consistent radius system, if the difference is barely visible at real size, or if custom clipping would hurt borders, shadows, or focus rings. Don't replace every input, button, or modal just to imitate an Apple-like silhouette. For native app icons, follow the platform mask rather than pre-rounding artwork to mimic it.

## Agent instructions

1. Inspect the existing component, platform and shape tokens. Show two versions at the same size, with the same fill, border and radius: normal vs. smoothed. Recommend one based on the actual screen and ask before a meaningful style change.
2. **Figma:** [Use Corner smoothing](https://help.figma.com/hc/en-us/articles/360050986854-Adjust-corner-radius-and-smoothing). The clip's 60% is a comparison starting point, not a required number.
3. **Native SwiftUI:** [Use the platform continuous style](https://developer.apple.com/documentation/swiftui/roundedcornerstyle/continuous) when it fits the component. Use the same contour for fill, stroke, and clipping where appropriate.
4. **Web:** Keep the existing CSS border-radius as the fallback. [CSS corner-shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape) can add a squircle-like shape where supported; it is not an exact match for Figma's slider or native SwiftUI. Add it only as a progressive enhancement (for example via @supports for the chosen value) and verify rendering on the target devices.

**Check:** Compare corners at normal zoom and narrow widths. When an image, inset button, or outline sits inside the card, check the gap around the bend instead of just comparing radius values. Verify that shadows, borders and focus indicators are not clipped and tap areas are unchanged.

**Component references:** [shadcn/ui Theming](https://ui.shadcn.com/docs/theming) is useful for consistent radius tokens. [Magic UI Magic Card](https://magicui.design/docs/components/magic-card) and [React Bits Glass Surface](https://reactbits.dev/components/glass-surface) are visual surface references, not verified equivalents for continuous corner geometry.
