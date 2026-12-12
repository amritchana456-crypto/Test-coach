# Pointer intent for flyout menus

Use this when a mouse user can open a submenu beside a list and must cross another row to reach it. Example: the cursor leaves **Automation** diagonally on its way to **Templates**. It briefly crosses **Integrations**; that alone should not close the submenu. This is interaction behavior, not a decorative hover animation, a new dropdown type, or a rule for touch.

## Choose the lightest fix

| Approach from the clip | When it helps | What to watch for |
| --- | --- | --- |
| Fixed delay | A little grace can help with forgiveness around a small gap. | Long waits also delay switches the user actually meant. The clip's 500 ms comparison illustrates that cost; don't adopt it as a default. |
| Safe triangle | Protect travel from the trigger to the near edge of a predictable side-opening submenu. | A triangle hard-coded to one side breaks if the panel flips. It can also be too narrow for an offset or below-trigger popover. |
| Safe polygon | Use the actual popup bounds to protect a path toward it. The clip illustrates one cursor point plus all four corners, reevaluating as the cursor moves. | Don't let protection stick after the pointer turns away or settles on a different row. The clip illustrates about 50 ms for a brief pause; tune with real input and do not treat it as a usability standard. |

## Agent instructions

1. Reproduce the diagonal problem with the existing component before adding code. Keep the existing behavior if it already handles it. If tap/click is enough, don't introduce hover merely for polish.
2. Start from the last pointer location in the active trigger as it leaves. Use the actual displayed panel bounds (including placement flips). Evaluate new pointer movement against the protected route toward the panel. Keep open over the panel itself. Avoid computing an always-valid polygon by using the current pointer both as the new vertex and as the point being tested.
3. Cancel the protection when movement clearly heads away; end temporary protection if the pointer settles on a different trigger. Do not block intentional clicks or stop sibling activation indefinitely. Clear any pending event handlers and timers when the panel closes, changes, or unmounts. Recompute bounds if the layout moves.
4. Mouse hover is optional. On touch, use a tap to reveal a nested list or open a dedicated subview if a side flyout would be cramped. On keyboard, keep normal activation and focus behavior and dismiss with Escape. Do not close a panel merely because the mouse left while keyboard focus is inside it. Where hover or focus reveals additional content, make it dismissible, reachable with the pointer and persistent while it is needed.
5. Pick semantics by purpose: ordinary destination links in expandable site navigation can use a disclosure button and links. A menu of app actions can use a menu primitive. Never make a link unreachable behind a hover-only panel. For a popover containing buttons or links, use an interactive disclosure/popover, not a tooltip.

## Verify

- Cross a neighboring row on the way to a far corner; the intended panel stays open.
- Stop on a sibling or deliberately move away; switching or closing works without a sticky pause.
- Check slow travel, fast travel, re-entry, left and right placements, and a flipped/below placement when supported.
- Repeat with keyboard and touch, and verify Esc restores focus appropriately on keyboard dismissal. Geometry must not be required for either input method.

## References

- [Floating UI useHover / safePolygon](https://floating-ui.com/docs/usehover#safepolygon): a ready-made pointer-intent tool when the existing primitive doesn't handle it. It addresses the same problem but needn't use the clip's exact geometry.
- [W3C hover or focus guidance](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) and [Disclosure navigation example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/).
- shadcn/ui: [Dropdown Menu](https://ui.shadcn.com/docs/components/radix/dropdown-menu) has submenu primitives for actions; [Navigation Menu](https://ui.shadcn.com/docs/components/radix/navigation-menu) is a navigation reference. Verify pointer behavior in the installed component before adding a second handler.
- [Magic UI Dock](https://magicui.design/docs/components/dock) and [React Bits Card Nav](https://reactbits.dev/components/card-nav) are visual or navigation references, not verified equivalents of the safe polygon.
