# Glass Blur

## In the clip
A centered form stays sharp while the page behind it is blurred.

## Instructions for the agent
This changes only the backdrop of the existing dialog. Use a dim/opaque fallback and keep text contrast high over all backgrounds. Prefer a simple scrim on low-powered phones and forced-colors. Blur does not hide private data securely; keep it out of the backdrop if the user should not see it.

## Checks
Test dark/light backgrounds at edges, scrolling performance, keyboard focus, unsupported blur and reduced motion. A blurred page must still be inert if the dialog is modal.

**References:** [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials) is a visual reference. CSS backdrop-filter plus a scrim can supply styling; it is not the dialog implementation.

[Back to the modal chooser](../../README.md).

[Refractive glass](../../../../foundations/glass-surfaces/refractive-glass/README.md) is a separate optional material variant, not a requirement for modal blur.
