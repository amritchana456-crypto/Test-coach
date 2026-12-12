# Star rating

Use five stars when someone should pick one value on a familiar rating scale, for example “How useful was this lesson?” Tile 17 shows stars filling up; the animation is optional. A read-only average such as “4.2 out of 5” is text plus optional decorative stars, not a form.

- **Start blank.** Add a clear question and actual labels for each choice, such as “1 star, not useful” through “5 stars, very useful.” Keep “Skip” separate when rating is optional.
- **Use one group of real choices.** Prefer native radios with a group label on the web or a tested component. Provide a visible focus ring and generous tap targets. Let keyboard users reach and change the value, and don't submit merely because they move focus or preview a star.
- **Separate preview, selection, and submission.** Hover can preview on desktop; don't require hover on phones. Show the selected number in text, not just color. If the rating is part of a feedback form, keep a separate “Submit rating” button and confirm only when saved. Preserve the choice if saving fails.
- **Check:** can someone tell the difference between unanswered and one star? Can they update it by keyboard and touch? Does the selected value stay clear without animation or color? Does it fit at narrow widths with larger text?

References: [W3C rating radio example](https://www.w3.org/WAI/ARIA/apg/patterns/radio/examples/radio-rating/) and [shadcn/ui Radio Group](https://ui.shadcn.com/docs/components/base/radio-group). Test with assistive tech rather than assuming a reference example works unchanged.
