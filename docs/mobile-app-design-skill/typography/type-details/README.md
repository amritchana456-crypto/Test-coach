# Type details

- **Kerning:** Spacing for a specific pair, such as AV. Start with the font's kerning; don't use global tracking to fix a single pair. Inspect large, short labels only where the uneven gap is visible.
- **Tracking:** Spacing across a run of letters (CSS letter-spacing). A short uppercase label may benefit. Don't force the value across paragraphs, scripts, or fonts.
- **Tabular numbers:** Equal-width digits in a typeface (CSS font-variant-numeric: tabular-nums, if supported by the font). Use for comparable columns and live counters. Align numeric columns consistently; tabular digits alone don't align decimal points in mixed formats.
- **X-height:** Height of the lowercase x, a clue to how big lowercase text looks at the same nominal size. Compare real labels, not just point sizes, especially when swapping fonts.
- **Leading:** Space between baselines in typography; on the web adjust line-height for readability and test at larger text sizes.
- **Line length:** How much text fits on a line. Limit long prose on wide screens without forcing the clip's 65-character guideline on phones, every language, or UI labels.
- **Widow:** The clip means a lone trailing word on a line. Fix by editing copy or trying balanced wrapping for a short heading. Don't force hard breaks throughout responsive text; CSS widows is a fragmentation property, not the fix for one short last line.

Test with real localized copy, long labels, and enlarged text. Keep a plain text baseline.