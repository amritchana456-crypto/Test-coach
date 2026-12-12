# Surface texture: decoration versus meaning

The supplied clip (1000085494.mp4, narration checked against frames) uses a repeated pattern in four ways. Compare a plain surface first. The useful question isn't “does it look expensive?” but “does the pattern help the user read, scan or understand this state?” The clip does not establish a retention benefit.

| Clip | Pattern | Job |
| --- | --- | --- |
| 0:00–0:09 | [Faded grid](faded-grid/README.md) | Give a sparse section depth without competing with its action. |
| 0:09–0:17 | [Pointer-revealed grid](../../motion/hover-reveals/surface/spotlight/pointer-revealed-grid/README.md) | Reveal the texture near a mouse pointer; mobile remains static. |
| 0:17–0:26 | [Unavailable slot hatch](../../forms/availability-picker/unavailable-slot-hatch/README.md) | Make unavailable slots recognizable without relying on color. |
| 0:27–0:36 | [Destructive-area hatch](../../layout/grouped-settings/danger-zone/warning-hatch/README.md) | Separate an irreversible action from normal settings. |
| 0:37–end | [Clear space behind copy](clear-space-mask/README.md) | Remove distracting dots behind text and buttons. |

Check light and dark themes, long translations, large text, narrow touch screens, focus and final contrast against the actual composited background. Decoration must not change hit areas, reading order, or meaning. Skip when plain spacing and hierarchy do the job. See [palette review](../ui-color-roles/palette-review/README.md).

For decorative animated gradients or reflections, see [shader surfaces](shader-surface/README.md).
