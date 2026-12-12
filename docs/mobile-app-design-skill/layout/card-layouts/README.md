# Card layouts: choose by the user's task

The North Tech Group clip compares ten presentations. The names below are the clip labels, not ten interchangeable layouts. Glass and icons are styling choices; stack, expand and carousel change how people get to the content. The reel is a visual reference, not a usability test or a requirement to use Claude.

| Clip examples | Use it when | Where it belongs |
| --- | --- | --- |
| 01 Even Grid | Cards have equal weight and people need to scan or compare them side by side. | [Auto-fit grid](../responsive-layouts/auto-fit-grid/README.md) |
| 02 Bento | Some cards need deliberately bigger slots because their content or priority is different. | [Bento](bento/README.md) |
| 03 List Cards | People scan labels, dates, status, or descriptions on narrow screens. Start with a clear row, not a tall gallery tile. | [Responsive list and detail](../responsive-layouts/README.md) |
| 04 Masonry | Independent visual items have natural mixed heights and are browsed in no strict sequence. | [Masonry](masonry/README.md) |
| 05 Swipe Deck | One card is the current item and users move through a short sequence. | [Swipe deck](swipe-deck/README.md) |
| 06 Featured | One item has a real reason to lead, while alternatives stay visible. | [Featured card](../featured-card/README.md) |
| 07 Glass Cards | A surface treatment suits the brand and stays legible over the actual background. It doesn't determine the layout. | [Glass surfaces](../../foundations/glass-surfaces/refractive-glass/README.md) |
| 08 Expand Card | People need extra detail on one item and should not lose where they were in the collection. | [Expand card](expand-card/README.md) |
| 09 Icon Cards | Cards link to different features or categories. Put a short visible label beside or below each icon; the icon alone is not the navigation. | [Icon consistency](../../foundations/icons/README.md) |
| 10 Peek Carousel | A short, horizontal browse benefits from a visible sliver of the next card. | [Peek carousel](peek-carousel/README.md) |

**Default:** Choose a list when text leads and an even grid when visual comparison leads. Only move to a fancier layout if it makes the job easier. Keep the same item order when narrowing the viewport. For a meaningful choice, show the user two or three fits for the app and recommend one before building.

**Catalog check:** [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card) is a card shell, and its [Carousel](https://ui.shadcn.com/docs/components/base/carousel) is a possible track/control base. [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) shows deliberate spans. [React Bits Masonry](https://reactbits.dev/components/masonry) and [Stack](https://reactbits.dev/components/stack) are visual/implementation references, not proof of correct order or access. No package is required to apply these rules.
