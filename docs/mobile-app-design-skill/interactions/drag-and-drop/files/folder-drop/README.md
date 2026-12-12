# Folder Drop

## In the clip
The clip shows Guide.pdf being dropped onto the existing Brand assets folder. Nothing in that example establishes folder upload from a device.

## When to use it
A coach files an already uploaded warm-up PDF in the Mobility folder. Use a Move to folder picker for touch and keyboard. Only add an actual device-folder import if separately needed and supported.

## Instructions for the agent
Represent source item and destination by stable IDs. Clearly show eligible folders and whether the operation is a move or a copy. Define name-conflict behavior in advance; don't silently replace. Check destination permissions, reject its current parent or invalid cycles for folder moves, and confirm only after the move succeeds. Preserve a safe navigation path when the item disappears from its original view.

## Acceptance checks
Try same parent, missing destination, permission failure, full folder list, duplicate names, and moving a folder into itself or a descendant if folders themselves are movable. Verify one logical item is moved, not unexpectedly copied, then reload.

## Component references
[Magic UI File Tree](https://magicui.design/docs/components/file-tree) can render the tree; [React Bits Folder](https://reactbits.dev/components/folder) is visual only. [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/base/dialog) can hold a folder picker. None supplies file-move rules.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
