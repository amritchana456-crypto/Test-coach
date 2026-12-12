# Confirm Delete

## In the clip
A short prompt asks the person to confirm removing a specific deal.

## Instructions for the agent
Use only for a consequential or irreversible action, not every reversible removal. Name the item and what happens; give Cancel and a specific label such as Delete draft instead of OK. Start focus on the least destructive safe choice when appropriate. Keep pending/error in context; don't show deleted until confirmed. When genuinely reversible, consider a direct action with clear Undo instead.

## Checks
Test cancel, keyboard default, double activation, failure, and focus after deleting the opener row. Verify Cancel never changes the record. Don't make swipe the only path.

**References:** [shadcn/ui Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog), [WAI-ARIA Alert Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/), and [Swipe to Delete](../../../drag-and-drop/actions/swipe-to-delete/README.md).

[Back to the modal chooser](../../README.md).
