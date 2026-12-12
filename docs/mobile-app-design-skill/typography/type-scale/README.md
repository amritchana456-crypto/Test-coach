# Type scale and text roles

**Use when:** The same kind of text changes size from card to card, or the heading and body look too similar. Keep the existing design system and native text styles if they already solve the problem. Read [type details](../type-details/README.md) for spacing terminology and [fluid type](../fluid-type/README.md) if a size itself should adapt with width.

## Five lessons from the clip

1. **Start from a ratio, not a pile of guesses.** The clip uses 16 × 1.25 repeatedly, then rounds for display: **16 → 20 → 25 → 31 → 39**. Calculate from the original base for each step, then round; don't multiply the rounded predecessor. This is a starting point for choosing sizes, not a rule that all text must fit the scale.
2. **Use a small set of size roles.** The clip simplifies a crowded dashboard to five sizes. Treat five as a starting budget for a screen or family of screens, not a hard cap. A compact set might be 12 metadata, 16 body, 20 section, 25 screen title, 31 display. Here 12 is an extra small role, not the next step of the 1.25 scale. Reuse styles by job rather than assigning a new size to each card.
3. **Choose body size for reading.** On the web, `1rem` is a useful starting point for body copy (often 16 CSS px at default browser settings), not a universal minimum. The clip uses 12px for supporting labels; don't shrink prices, instructions, or status users rely on just to meet a size budget. On native apps follow system text roles and support user font scaling; do not copy web pixel values into native-only styles.
4. **Give paragraphs more line space than short display titles.** Start by comparing body at about `1.5` and large headings at about `1.2`, as the clip does. Use unitless web line heights so they scale with font size. Adjust for the actual font, wrapped text, and scripts with taller marks. Never clip or hide enlarged text to keep a tight layout.
5. **Start with two weights.** The clip compares scattered weights with regular (400) and semibold (600). Use regular for reading and semibold for emphasis if the font supports those weights. Add another weight when it serves a clear role, not because a number is available. Do not rely on weight alone to signal an important state.

## Agent workflow

- On the authorized screen, inventory the rendered styles for body, headings, labels and numbers. Note close sizes serving the same purpose, weak distinctions, and text that becomes hard to read.
- Map real examples to the existing tokens first. If none fit, propose a small role-based set and show a before/after on a representative screen. For a meaningful redesign, recommend one option and ask before applying it widely. Keep semantic heading levels independent of their visual sizes.
- Test long localized titles, large values, small screens and supported large-text settings. On web, check zoom, enlarged default fonts, and user spacing overrides without clipping or losing functionality. WCAG's `1.5` line-height override check tests whether the layout tolerates user spacing; it does not prescribe that line height for all headings by default.

## References

- [shadcn/ui Typeset](https://ui.shadcn.com/docs/typeset): examples of named text roles. Keep semantic structure and app tokens.
- [Magic UI Text Animate](https://magicui.design/docs/components/text-animate) and [React Bits text animations](https://reactbits.dev/c/text-animations): optional motion references, not type systems. Read the text with the animation off first.
- [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography) and [WCAG Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html): platform readability and spacing guidance.

The clip ends with a paid-tool ad. The typography lesson needs no purchase, install, or command.
