# Spacing and borders
Group with space first, a subtle surface second, and a quiet line only when needed. Avoid drawing the same boundary twice. In a simple table, align values and start with horizontal separators. If rows have leading icons, try insetting the divider to the text column.
**Do not remove useful borders:** inputs must still look editable and focused or selected items must be clear without depending on color alone. The reference's 6–8% white line is for decoration, not a default for controls.
**Check:** compare a heavily outlined version with a grouped version. Scan it on a phone, then tab through fields and controls to make sure focus stays visible.
**Source:** designmotionhq reel shared by Amrit, “Stop adding borders.”

**Reference:** the whitespace comparison shows why consistent tile gaps are easier to scan than a near-touching grid. Check the gaps between tiles and the outer padding separately, without treating either screenshot as a fixed sizing recipe. See [Button inline padding](button-inline-padding/README.md) for a control-specific variant.

**Measure nested corners:** Use [Nested corner radius](nested-corner-radius/README.md) when a rounded button, image, or panel sits close to a matching rounded corner. Measure the border and the gap before choosing an inner radius.

**Choose the curve:** [Continuous corners](continuous-corners/README.md) ease into the curve for a softer silhouette. This is separate from measuring the inset between nested corners.

## Separate the page grid from card spacing

The lighting-controls clip shows the same cards going from two columns to one. The outer grid sets the card positions, space between cards, and room at the screen edges. Each card sets its own padding and icon-to-label gap; those don't automatically shrink when the outer grid stacks. The clip's 8px icon gap and 16px side padding are examples, not required tokens.

**Agent check:** Inspect both widths. Let the grid reflow when a full card no longer fits, rather than squeezing the contents to match page grid lines. Make the label wrap or change the card's internal layout if it still gets cramped; change the inner spacing only to solve a problem inside the card. Keep the switch reachable and check long labels, enlarged text, and reading/focus order. See [Auto-fit grid](../responsive-layouts/auto-fit-grid/README.md) for the outer layout.

**References:** [CSS gap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap) for spacing in either container, [shadcn/ui Item](https://ui.shadcn.com/docs/components/base/item) for row structure, [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) and [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) for visual comparison only. No library is needed for the spacing rule.

See [the four wallet examples](../../references/component-showcases/less-noise-wallet/README.md) for individual before/after checks on card surfaces, nested frames, and row dividers.
