# Bottom Sheet

## In the clip
A Quick add panel rises from the bottom and leaves some of the prior screen visible.

## Instructions for the agent
Use for a short action or related choices, such as choosing equipment. Decide whether the background is blocked; only a blocking sheet is modal. Keep a visible close or cancel besides dragging, and pad for the safe area and keyboard. Allow content scrolling separate from any handle. Prefer full screen if the user needs a long form or ample keyboard space.

## How the motion works
Translate the panel upward from just below its resting edge and, if modal, fade the backdrop independently. Don't slide the whole background page. If it blocks the background, apply [dialog focus behavior](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) from open through dismissal, not just once the motion ends. Closing should still work if there is no animation.

## Checks
Test small and tall viewports, keyboard covering the last action, drag cancellation, backdrop policy, Escape where expected, focus return and reading order.

**References:** [shadcn/ui Drawer](https://ui.shadcn.com/docs/components/base/drawer) and [Apple Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets).

If the sheet blocks the background, check [Modal scroll lock](../../scroll-lock/README.md) at the ends of the sheet’s scroll range.

[Back to the modal chooser](../../README.md).
