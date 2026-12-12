# Swipe to Delete

## In the clip
A horizontal swipe exposes the delete action and the result includes Undo. This is a row gesture; there is no drop target.

## When to use it
For low-risk, reversible list cleanup, such as removing an exercise from an unsaved draft. Don't make swipe the only route or apply full-swipe deletion to sensitive, shared or irreversible records.

## Instructions for the agent
Default to swipe-to-reveal, then require a labeled Delete or Remove tap. Keep a visible row menu/action for touch, keyboard and screen readers. Use horizontal direction locking, preserve vertical list scroll, snap back on cancel/short swipe, and test conflicts with edge-back. For undoable deletes, provide a discoverable Undo control and restore the exact original row/order. For irreversible actions, use explicit confirmation instead of implying undo. Show errors rather than an invented successful delete.

## Acceptance checks
Test a short swipe, a diagonal scroll, vertical scroll starting on the row, wrong direction, cancellations, touch near the screen edge, delete with keyboard, undo, focus after removal, and failure. The action must still work without motion.

## Component references
[Motion for React gestures](https://motion.dev/docs/react-gestures) can provide presentation, not deletion. [shadcn/ui Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu), [Sonner](https://ui.shadcn.com/docs/components/aria/sonner), and [Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) are UI building blocks. No verified free Magic UI or React Bits swipe-delete implementation.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
