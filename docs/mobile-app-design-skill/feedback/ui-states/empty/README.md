# Empty state

A successful load returned no items. Explain why the space is empty if known and give one useful next step. “Nothing saved yet · Browse items” is better than “No data.” For an intentionally cleared list, don't imply an error. For a failed load or a filtered search, use the matching state instead.

## Select the empty message by cause

- **Nothing created or saved yet:** explain what belongs here and show the one step that would put something here, such as **Browse books** from an empty saved list. Reuse an existing page action instead of duplicating it.
- **Waiting for something outside the user's control:** use [passive empty states](waiting-for-activity/README.md). A busy-looking button doesn't help when there's nothing to do.
- **A known milestone needs to happen first:** use [not started or not unlocked](before-a-milestone/README.md). Explain the actual qualifying event without inventing progress.
- **No matches, not no data:** use the [no-results guide](../no-results/README.md). A failed or pending request has its own state.

Put the message in the region that is empty; keep working search, tabs, and surrounding content available. Try title and next step before adding artwork. An icon or illustration is optional and should never carry the only explanation. Test the initial empty state, arrival of the first real item, and removal of the last one. For an update without navigation, use a short [status announcement](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) where applicable rather than moving focus.

See [20 app examples from the clip](reference-20-apps.md) and [IBM Carbon’s empty-state guidance](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states). [shadcn/ui Empty](https://ui.shadcn.com/docs/components/base/empty) offers the basic layout. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are visual references only; no motion is necessary to explain an empty state.

[Back to the release checklist](../README.md).
