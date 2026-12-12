# Dark theme: remap roles, do not invert pixels

Keep the same meaning and hierarchy in both themes. Make an explicit light and dark mapping for canvas, elevated surfaces, foreground and muted text, primary action and its label, focus, and status colors. Reuse an existing mapping when it works. Keep photos and brand artwork from being accidentally inverted; use an approved variant when the mark is hard to see.

1. Compare the same screen in both themes. The next action should still lead and raised layers should still read as separate. Where shadow disappears on dark surfaces, try a subtle tone change or a visible edge if it is needed.
2. Check normal, pressed, selected, focused, error, and overlay combinations on real screens, not just swatches. Keep status meaning visible without hue. Verify text contrast and any required control boundaries on their actual backgrounds.
3. Near-black text and dark gray surfaces are style options, not rules. Keep pure black where it serves the design and the actual pairs remain readable; don't soften text until it loses contrast.

Example: on a booking screen, a dark confirmation sheet can use a slightly lighter surface than the page; the Confirm button still leads. Do not convert a white screen into its color negative or reverse a warning into a decorative accent.

See [shadcn/ui theme token mappings](https://ui.shadcn.com/docs/theming), [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), and [theme picker behavior](../../../layout/grouped-settings/theme-picker/README.md).
