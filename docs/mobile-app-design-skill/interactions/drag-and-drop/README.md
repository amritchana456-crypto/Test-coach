# Drag, drop, and swipe

Source: Faros Agency, “8 Creative Drag & Drop Interactions,” UI Lab / 009, the clip shared by Amrit. The eight cards run side by side in an edited loop; they are visual references, not proof of working persistence, accessibility, or timing. “Swipe to Delete” is a swipe gesture, not a drop. None of the eight is itself a dropdown menu; a menu can be one of the no-drag alternatives.

## Choose by the job

| From the clip | What actually changes | Open |
| --- | --- | --- |
| Reorder List | Position in the same list | [Reorder list](sorting/reorder-list/README.md) |
| Kanban Move | Workflow column, and sometimes position in that column | [Kanban move](sorting/kanban-move/README.md) |
| File Drop | A device file is staged for upload | [File drop](files/file-drop/README.md) |
| Folder Drop | An existing item moves into an existing folder | [Folder drop](files/folder-drop/README.md) |
| Magnetic Grid | A tile lands in a valid grid cell | [Magnetic grid](organization/magnetic-grid/README.md) |
| Drag to Merge | Two items create a group | [Drag to merge](organization/drag-to-merge/README.md) |
| Shopping Cart | A product and quantity are added to the cart | [Shopping cart](actions/shopping-cart/README.md) |
| Swipe to Delete | A row reveals or invokes a destructive action; no drop target | [Swipe to delete](actions/swipe-to-delete/README.md) |

[Calendar reschedule](organization/calendar-reschedule/README.md) changes a scheduled date rather than list order.

## Baseline for the agent

1. **Keep a tap/click path and keyboard access.** A visible Add button, Move menu, file picker, or accessible row action must complete the same job. A keyboard drag mode alone is not the single-pointer alternative described by [WCAG 2.2: Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html). For directional swipes also check [Pointer Gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html). Match existing native interaction patterns when building native; see [Apple drag and drop](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop).
2. **Show liftoff, candidate, drop, and result.** For internal drag, keep a placeholder or preview, label the valid destination, and make invalid destinations distinguishable without color alone. Commit only on a valid completed action. Cancel cleanly on Escape (where applicable), pointer cancellation, or an invalid drop. Restore focus to a sensible equivalent control and announce the result once.
3. **Don't fight scrolling.** Prefer a dedicated handle for reorder/move; don't register a tap as a drag. Preserve vertical scrolling in swipe lists. Test with touch, keyboard, screen reader, and mouse or trackpad; don't treat hover as the only feedback. Use reduced motion without removing the result or state label.
4. **Separate preview from changes to data.** Exercise permissions and reject invalid destinations on the authoritative side where applicable. Show pending, success, and failure separately. Revert or reconcile after a failed save. Don't show a successful upload, move, or delete just because an animation played.
5. **Choose primitives before decorative effects.** For React internal sorting, start with [dnd kit sortable](https://dndkit.com/concepts/sortable/) and match your installed package generation; don't combine its legacy and current APIs. Device file import uses a file input and the browser's file-drop events, not a sortable array. Add optional motion only after the simpler controls work.

## Component research

- **[shadcn/ui](https://ui.shadcn.com/docs/components/base/dropdown-menu):** use Button, Dropdown Menu, Input, Progress, Badge, Alert Dialog, or Sonner for controls and feedback. These are building blocks, not a drag engine. Entries in external shadcn-compatible registries are not shadcn/ui core.
- **[Magic UI](https://magicui.design/docs/components):** [File Tree](https://magicui.design/docs/components/file-tree) is a folder-structure reference and [Dock](https://magicui.design/docs/components/dock) a visual lure/target reference. Neither is evidence of a working drop, file upload, or sortable grid. Don't substitute a decorative effect for the behavior.
- **[React Bits](https://reactbits.dev/get-started/index):** its free [Dock](https://reactbits.dev/components/dock), [Folder](https://reactbits.dev/components/folder), and [Magnet](https://reactbits.dev/animations/magnet) are optional visual references. Magnet follows the pointer; that is not grid snapping. [Draggable Grid](https://pro.reactbits.dev/docs/components/draggable-grid) is listed in **React Bits Pro**, so don't recommend it as a free dependency. No verified free drop-in match across those catalogs was found for this set.
- Record whether a match supplies actual behavior, a UI building block, or visual inspiration. Check the exact docs, API, and license before copying anything. No external code is included here.
