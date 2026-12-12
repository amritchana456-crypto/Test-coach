# Split button: default action plus related choices

**What the clip shows:** A single pill contains a **Save** action and a separate chevron that opens **Save as**, **Save a copy**, and **Export**. The chevron changes appearance when the menu opens. CSS anchor positioning keeps the floating menu aligned to the group as it moves. The clip does not establish keyboard behavior or support in every target browser.

**Use when:** One action is the clear default and people sometimes need closely related alternatives. Use one plain button if there is only one action; use one menu button when people must choose every time. Keep unrelated or high-priority actions separate. On a narrow screen, choose a labeled menu button or a separate labeled secondary action if the split becomes hard to tap.

## Build the behavior first

- Use two sibling buttons in a group, not one nested button. The primary button performs the named action. The menu trigger opens choices without performing the primary action; give it a name such as “More save options” and expose its expanded state. Give both visible focus, a clear divider or other boundary, and adequate independent tap areas. The chevron is decorative when the trigger has a name.
- Use the existing accessible menu primitive. For ARIA menu semantics, move focus into the menu on open, support arrow keys and Escape, and restore focus to the trigger on dismissal unless the selected action moves focus elsewhere. An HTML popover supplies a floating surface, not menu keyboard behavior. If using a simpler disclosure with ordinary buttons, follow that interaction model instead of assigning menu roles without implementing their behavior.
- Align the menu to the group while keeping it in the viewport. Prefer the installed menu's placement and collision handling. On the web, CSS anchor positioning is an optional alternative: anchor to the intended group or trigger, support edge flipping, and ensure repeated controls don't attach to the wrong anchor. Feature-detect what you use and keep a working fallback for unsupported browsers or webviews. Test narrow widths, zoom, clipping parents, scrolling, and right-to-left layouts. Don't assume a supported anchor function means every piece of the layout works.
- Open styling can be as simple as flipping the chevron or rounding the trigger. Keep the two hit areas stationary and preserve focus. Skip motion when reduced motion is requested.

**Acceptance checks:** Save runs once without opening the menu. Tapping the chevron opens only the alternatives. Escape closes and returns focus. The menu stays attached and fits near either edge. Verify touch, keyboard, screen reader, long labels, and repeated instances.

**References:** [shadcn/ui Button Group](https://ui.shadcn.com/docs/components/base/button-group) plus [Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) are behavior starting points. [MDN CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning) and the [WAI-ARIA Menu Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) cover placement and menu interaction separately. No equivalent free behavior primitive was verified in [Magic UI](https://magicui.design/docs/components) or [React Bits](https://www.reactbits.dev/get-started/introduction).

This is not [Button Split Reveal](../../../motion/hover-reveals/surface/button-split-reveal/README.md), which animates one action and has one focus stop.
