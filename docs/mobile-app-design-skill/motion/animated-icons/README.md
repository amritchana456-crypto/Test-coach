# Animated icons: reuse by what changed

The “Icons that feel alive” clip shows six icon transitions in slow motion. Times and overshoot are clip callouts, not standards. Use the motion only when it clarifies a real state or a new action. Compare it with a plain icon update, then follow the skill's show, recommend, and ask rule for meaningful changes.

| Clip example | What the motion says | Other places it can fit |
| --- | --- | --- |
| [Play / pause](play-pause/README.md) | The same control now does the opposite action. | Podcast player, video preview, guided audio. |
| [Download](download-ring/README.md) | Ready → working → confirmed. | Export a report, save an offline map, download a document. |
| [Sun / moon](theme-morph/README.md) | An appearance choice changed. | Reading mode in a reader or a compact theme shortcut. |
| [Search / close](search-to-close/README.md) | A control now closes the region it opened. | Optional search, compact filters, small toolbar panels. Use different icons for a different action. |
| [Send](send-flight/README.md) | A specific item was handed off. | Send a message, share a file, submit feedback. |
| [Unlock](unlock-spring/README.md) | Something is now available after confirmation. | Unlock a lesson after meeting a requirement, or show that editing became available. |

**Audio cross-check:** The narration adds that the play triangle splits into two parts, the sun retracts its rays before a shadow reveals the crescent, the search ring recedes as its handle swings, and the send plane follows a curve while a replacement springs in. These are construction clues for the drawn icons, not requirements for every reuse.

**Build:** Keep the real control, focus and touch area fixed. Update the action or status immediately when it changes, then decorate. Reuse an existing symbol family. Animate separate SVG pieces or crossfade between two finished icons. If directly interpolating an SVG path, check command compatibility rather than treating any two paths as interchangeable. Skip motion for uncertain states or when reduced motion is on. See [SVG paths](https://www.w3.org/TR/2018/CR-SVG2-20181004/paths.html), [SVG assets](../../foundations/icons/svg-assets/README.md), and [motion timing](../timing/README.md).

**Catalog check:** [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) is a control base; [Magic UI Animated Theme Toggler](https://magicui.design/docs/components/animated-theme-toggler) and [Circular Progress Bar](https://magicui.design/docs/components/animated-circular-progress-bar) are related visuals. [React Bits Click Spark](https://reactbits.dev/animations/click-spark) is a decorative effect, not a status signal. No dependency is required to copy the principle.

For the other clip, see [Six details in slow motion](../slow-motion-details/README.md#where-else-the-patterns-fit).
