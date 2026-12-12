# Collapsible

## In the clip
The sidebar collapses to a rail and exposes a wider labeled layout in its expanded state.

## Instructions for the agent
Start with readable labels; allow a clearly named toggle to trade width for space, not to change navigation. Keep active page, ordering and meaningful focus stable in both states. If you persist desktop preference, don't let it override the separate phone layout. Use a breakpoint based on useful main-pane width.

## Checks
Resize across the breakpoint mid-session, use keyboard toggle, ensure no duplicated tab stops, and test that the collapse controls never obscure content.

**References:** [shadcn/ui Sidebar](https://ui.shadcn.com/docs/components/base/sidebar) supports collapse configurations; keep your route state separate.

[Back to the sidebar chooser](../../README.md).
