# Six responsive CSS techniques

Source: the “CSS Responsive Layout Tricks” reel shared in chat. The clips show six tools, not six breakpoints. The snippets in the guides are original examples and are not tied to any project.

| Goal | Use |
| --- | --- |
| Fit as many equal-width cards as possible | [Auto-fit Grid](auto-fit-grid/README.md) |
| Grow a heading with clear size bounds | [Fluid Type](../../typography/fluid-type/README.md) |
| Keep media proportions while width changes | [Aspect Ratio](aspect-ratio/README.md) |
| Let chips or controls flow naturally to another row | [Flex Wrap](flex-wrap/README.md) |
| Change a component based on its own available width | [Container Queries](container-queries/README.md) |
| Leave gutters without making prose too wide | [Smart Widths](../css-sizing-units/smart-widths/README.md) |

Use the simplest tool that answers the actual problem. Widths, gaps, ratios and max values are starting points, not globally enforced tokens. Test the narrowest parent, transitions between widths, long translated text, 200% zoom and increased default text size. Preserve document and focus order, and compare with a simple one-column fallback. The showcase's “zero media queries” idea fits many grids, but page-level breakpoints can still be useful.

**Catalog check:** [shadcn/ui Aspect Ratio](https://ui.shadcn.com/docs/components/base/aspect-ratio) is an optional wrapper. [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) and [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) can help compare styles, but neither is needed for these six native CSS techniques and neither proves reflow or accessibility. No code from the reel or components was copied into the examples.
