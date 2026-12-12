# Tonal scales: choose shades by job

The clip's shade ladder illustrates how a color can supply several usable tones. Do not generate a 50–900 scale for every hue by default. Start with the roles the interface actually needs: action fill, text on that fill, a quieter tint, and any distinguishable hover, pressed, or focus treatment.

- Use a shade ladder as raw material. Assign named roles to the tones (for example, primary, on-primary, primary-hover), and let components use the role instead of picking an arbitrary swatch.
- Work from pairs: button text against the normal and pressed fill, tinted panel text against its surface, and required focus or state indicators against adjacent colors. An evenly numbered ladder does not mean evenly readable states. Retest any opacity or gradient over the actual surface.
- Example: in a booking app, the same blue family might supply a solid Reserve button and a quiet informational panel. They need different text pairings; the panel does not become an action because it shares a hue.

[OKLCH](../oklch/README.md) can help build the ladder. [shadcn/ui theming](https://ui.shadcn.com/docs/theming) is a reference for naming and mapping roles. [Back to palette review](../palette-review/README.md).
