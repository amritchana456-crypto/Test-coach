# Reorder List

## In the clip
A task changes position in the same list; the other rows make room.

## When to use it
A coach orders exercises within a workout. Skip for read-only lists or a list ordered by a fixed sort such as date.

## Instructions for the agent
Use stable item IDs, a dedicated drag handle, and an insertion slot. On release move the item once, store the new order, and keep focus on the moved item. Add Move up, Move down, or Move to position; disable impossible moves. Announce the resulting position, for example “Squat moved to position 2 of 5.”

## Acceptance checks
Test first/last rows, a long scrolled list, rapid repeated reorders, cancel, rejected save, and persistence after reload. Confirm dragging a handle does not open the row and dragging elsewhere does not block scrolling.

## Component references
[dnd kit sortable](https://dndkit.com/concepts/sortable/) for behavior; [shadcn/ui Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) for simple Move actions. Magic UI and free React Bits were checked for references; no verified free reorder engine from those catalogs.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
