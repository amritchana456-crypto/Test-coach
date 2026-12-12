# UI color roles

**Observed:** The color cheat sheet explicitly calls out accent, errors, meaning, text on color, saturation and links.

1. Choose one main action accent as your default; give genuinely secondary actions less visual emphasis.
2. Pair errors with words beside the affected field and associate that message with it. A red border alone cannot tell the person what to fix.
3. Give semantic colors stable meanings across screens, while also using a label or icon. Reserve destructive styling for destructive actions.
4. Check text contrast on actual button fills, gradients, hover/pressed states and both themes. For WCAG AA text contrast, use the applicable [4.5:1 normal / 3:1 large-text thresholds](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and check focus and controls separately. Don't copy the image's example ratios as test results.
5. Tint large panels; save saturation for small meaningful accents. Avoid giving every metric or button the same emphasis.
6. Make inline text links recognizable without color alone; an underline is a strong default. See [WCAG Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

**Fitness example:** strong accent for Start Workout, quiet surface colors for History, destructive treatment plus an explicit label for Remove. Compare a static neutral UI first. [shadcn/ui Field](https://ui.shadcn.com/docs/components/base/field) is an error/copy layout primitive, not an automatic contrast or validation guarantee. Magic UI and React Bits effects don't define semantic color roles.

Use the [proactive palette review](palette-review/README.md) to spot competing emphasis, test a quieter alternative, and recommend a targeted fix without redesigning the palette.

See [surface texture](../surface-texture/README.md) for when grids, dots or hatching help versus when they obscure the content.
