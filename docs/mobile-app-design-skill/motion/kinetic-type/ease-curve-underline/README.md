# Ease-curve underline

**In the clip:** A line draws under a signature-style word with changing speed, and the word follows the movement. This emphasizes a title, not a link, selection state or sign that an action succeeded.

**Use:** A one-time editorial accent under a short phrase. Keep the word readable at the start; animate the decorative line rather than hiding or moving the whole phrase. A simple line can reveal via a transform from its intended start edge; use an SVG stroke for a custom curve. Keep normal links recognizable, leave room for descenders and don't extend a line under unrelated text. For wrapped copy, use a per-line treatment or a static accent.

**Check:** Test narrow widths, right-to-left flow, zoom and no-motion mode. Use a complete static line (or no decorative line) when motion is reduced. [Magic UI Line Shadow Text](https://magicui.design/docs/components/line-shadow-text) is adjacent decoration, not a verified match for this draw-on line. [Back to kinetic type](../README.md).
