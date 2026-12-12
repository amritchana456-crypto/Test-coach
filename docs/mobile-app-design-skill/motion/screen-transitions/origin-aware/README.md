# Origin-aware animation

A menu or popover appears from the control that opened it, helping the user see where it came from. Animate around the trigger or the popup's actual attached edge, accounting for an overlay that flips near the screen edge. This is different from a [shared element transition](../shared-element/README.md), where the same visible object connects two views. The action and focus should not wait for the movement. Use a simple fade or immediate change if reduced motion or layout makes the source animation unhelpful.

Test Escape or Back, rapid reopen, and triggers near each screen edge.