# Touch gestures

**Observed:** The supplied Kaysar Zami poster is titled “10 Mobile Gestures,” but the visible panel shows **nine labeled examples**. Don't invent the tenth. Its two contact icons are a legend, not extra examples; two drawings share the one-axis label.

| Visible example | Design use / alternative |
| --- | --- |
| Tap | Activate a standard labeled control. Keep it the default for common actions. |
| Press & hold | Optional shortcut to contextual actions. Provide a visible More button. |
| One-axis horizontal drag | Adjust a custom horizontal control where needed. Offer tap/key controls and watch for Back gesture conflicts. |
| One-axis vertical drag | Move along a vertical axis; preserve ordinary scrolling. For reordering use a handle and Move up/down. |
| Two-axis drag | Position an item horizontally and vertically. Give a tap-to-place or directional control alternative. |
| Free movement drag | Free placement on a canvas; keep a cancel path and position controls. |
| Both move, drag | Two-finger pan only in a space where it makes sense; offer a non-gesture route to the view. |
| Both move, pinch | Optional zoom; provide Zoom in/out or a larger view button. |
| Axis and movement | Two-finger rotation as illustrated; provide Rotate controls if rotation is part of the task. |

**Agent:** These are descriptive illustrations, not gesture engine specifications. Keep [drag and drop](../drag-and-drop/README.md) for what changes when the item lands and [swipe to delete](../drag-and-drop/actions/swipe-to-delete/README.md) for row actions. Do not intercept pinch-to-zoom on ordinary web screens or make any key job gesture-only. See [W3C Pointer Gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) and [Apple Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures).

**Test:** use a real touchscreen when possible; try scroll, long-press cancellation, edge Back, zoom and operation using only taps and a keyboard. [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) supplies fallback controls. No verified gesture engine in Magic UI or React Bits; their visual motion is not a gesture system.
