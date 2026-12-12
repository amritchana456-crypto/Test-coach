# Expandable search

**In the clip:** GT Media, UI 026, “Search Bar v1.” A round search trigger grows into a pill. Typing filters a short list and highlights matching text. Closing clears and shrinks it. The on-screen `index.html`, `style.css`, and `app.js` fragments show a shape/width animation and case-insensitive prefix filtering. The clip does not show a complete licensed source package, real keyboard focus, a backend, or working remote search. I did not verify a public download or reuse license, and no reel code or assets were copied.

## Where it belongs

Use it when search is a secondary action in a tight header and the trigger is easy to find. For a page whose main job is search, start with a visible, labeled field instead. For example, collapse optional search in a crowded dashboard header, but leave the field visible on a dedicated catalog or library screen. Don't call this a [command palette](../../modals/recipes/command-palette/README.md): it filters content instead of executing commands.

## Instructions for the agent

1. **Closed → open:** use a real named button and a real labeled search field. Focus the input immediately, not after motion. Reserve room for expansion; size it to the usable container, not fixed pixel positions taken from a clip.
2. **Type → results:** for a small local list, simple filtering is fine. Keep a plain list of links/buttons if the result opens content. If the result sets an input value, use a real [combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) with its proper keyboard behavior, not a list dressed up to look like one. Keep labels readable and highlights decorative. Render query fragments as text; don't inject untrusted query HTML. With remote search, show distinct loading, no matches and failure states; cancel or ignore stale requests.
3. **Close and return:** make Close a visible labeled action and handle Escape where appropriate; restore focus to the trigger. A Clear control can keep the field open. Decide whether to retain or reset a query based on the workflow; the clip and local demo reset on close. Touch users must not need hover. Ordinary inline search does not need a modal or focus trap.
4. **Motion:** use a short width change in a reserved slot or simply switch states. With reduced motion, show the field instantly. Don't push adjacent controls around or obscure the search field when the keyboard opens.

## Code reference

[Original standalone HTML demo](demo.html): fictional exercises, local substring filtering, match highlight, empty/no-match messages, click or Tab/Enter result activation, and Escape/close with returned focus. Substring filtering intentionally differs from the poster's visible prefix snippet; typing “row” will still match “Dumbbell row.” Choosing a row only updates a demo message. There are no dependencies, remote requests or client records.

**Verified in headless Chromium:** 320px and 390px simulated touch viewports, filtering and selecting, no-result state, close/reopen, no horizontal overflow or script errors, plus keyboard Tab/Enter/Escape and reduced-motion behavior. No device/Safari or screen reader run claimed.

**Catalog check:** [shadcn/ui Input Group](https://ui.shadcn.com/docs/components/base/input-group) is the field base; [Combobox](https://ui.shadcn.com/docs/components/base/combobox) is for value selection. [Magic UI Search Input with Icon](https://magicui.design/blog/search-input-with-icon) is a related reference, not this exact grow/close behavior. [React Bits Pro Command Menu](https://pro.reactbits.dev/docs/app-ui/command-menu) is a paid related pattern, not a free exact match; none was verified in the free catalog.
