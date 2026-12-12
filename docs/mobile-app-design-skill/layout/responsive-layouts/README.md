# Responsive layouts
Fit the content, not a device name. On a narrow screen, show a list or its detail one at a time; make the main controls easy to reach. At wider sizes, use list and detail together only while both stay readable. A full sidebar can take over from a slim rail when there's room. Cap the reading width on a large display.
**Check:** resize between standard device widths and find where the design gets cramped. Try long labels, larger text, keyboard navigation and a selected item. Keep the same information and task available.
**Source:** the responsive inbox reel shared by Amrit used 4/8/12 columns and 16 px phone margins as examples, not mandatory breakpoints. [Apple layout guidance](https://developer.apple.com/design/human-interface-guidelines/layout).

See the [sidebar chooser](../../interactions/sidebars/README.md) for deciding when to keep labeled navigation, collapse it into a rail, or use a temporary drawer.

[Six responsive CSS techniques](css-techniques.md) gives practical examples for grids, type, media, wrapping, component width and reading width.

## Grid guides are not card counts

The uiuxaadi slides distinguish columns and rows (tracks), gutters (gaps between tracks), and outer margins (space at the page edges). A four-track phone grid can still show **one card per row** if each card spans all four tracks. Don't confuse the number of alignment tracks with the number of visible cards, or infer counts from a stylized diagram. Choose spans and breakpoints where real content still fits. Use the existing spacing scale; the slides' 4- and 8-point examples are not device units or required values. See [spacing and borders](../spacing-and-borders/README.md) and the [CSS Grid specification](https://www.w3.org/TR/css-grid-1/).
