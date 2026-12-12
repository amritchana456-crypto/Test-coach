# Magnetic Grid

## In the clip
A grid tile snaps into a highlighted cell. The clip does not establish whether an occupied cell swaps, shifts, or rejects.

## When to use it
A client customizes which cards appear on their dashboard. Skip when the layout isn't user-editable or there is no benefit over simple Move up/down.

## Instructions for the agent
Define whether the grid is ordered or stores fixed cells, then define the rule for an occupied cell: swap, shift, or reject. Calculate targets from real cell positions at the current width. Preview the legal cell and snap on release, not throughout ordinary hover. Preserve logical reading/focus order. Offer Move to position or directional tap controls. Save intent in IDs/indexes or cell coordinates, not raw screen pixels.

## Acceptance checks
Check empty, occupied and invalid cells; test resize/orientation change, scroll and cancel during drag, a phone breakpoint, large text, keyboard navigation, and reduced motion. Verify the same saved order reflows predictably after reload.

## Component references
[dnd kit sortable](https://dndkit.com/concepts/sortable/) is a behavioral starting point for ordered grids; fixed cells need their own rules. [Magic UI Dock](https://magicui.design/docs/components/dock) and [React Bits Magnet](https://reactbits.dev/animations/magnet) are visual only. [React Bits Pro Draggable Grid](https://pro.reactbits.dev/docs/components/draggable-grid) is a Pro reference, not a free recommendation. Use shadcn/ui Button or Dropdown Menu for the move alternative.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
