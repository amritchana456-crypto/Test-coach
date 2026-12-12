# Overlap for space

**Observed:** The before/after image overlaps the owner avatar across the cover boundary and compresses a row of member avatars. They solve different spatial problems:

- [Avatar across the cover edge](cover-avatar-overlap/README.md): connects identity to a cover image.
- [Overlapping avatar group](avatar-group-overlap/README.md): fits a compact member summary.

**Agent:** Overlap decoration or redundant previews only. Don't obscure names, body text, a focus ring, or a usable touch target. Reserve the real layout footprint so the card does not jump on image load, and compare with a no-overlap layout at larger text and narrow widths.
