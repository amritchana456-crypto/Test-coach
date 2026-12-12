# Kanban Move

## In the clip
A task moves from one named status column to another. This is a workflow change, not just a new row index.

## When to use it
A coach moves a check-in from To review to Reviewed, but only where that transition is allowed. On a narrow phone, prefer a status list or segmented view plus Move to rather than forcing people to drag between off-screen columns.

## Instructions for the agent
Use separately identified columns and cards. Give even empty columns a usable target. Preview the destination column and insertion position; define allowed transitions and save status and position together if both matter. Offer a Move to status menu even when the board is visible. Reject invalid or stale moves and show the actual current status.

## Acceptance checks
Test same-column reorder separately, empty columns, forbidden status, cancellation, stale cards, long columns, and narrow touch screens. Don't update counts twice or announce a move that was rejected.

## Component references
[dnd kit multiple sortable lists](https://dndkit.com/react/guides/multiple-sortable-lists/) as a starting point for the board; [shadcn/ui Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) for Move to. No verified Kanban engine in the Magic UI or free React Bits references.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
