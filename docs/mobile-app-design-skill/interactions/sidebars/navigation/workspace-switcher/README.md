# Workspace Switch

## In the clip
The sidebar header can select a different workspace, separate from the page links.

## Instructions for the agent
Use only for real multi-workspace products. Label the current workspace and available alternatives. Switching context isn't opening a tab or navigation group: load the correct authorized scope first, indicate loading/error, and avoid showing stale workspace data during a switch. Preserve meaningful unsaved work or clearly prompt before discarding it. Skip for a single-workspace app.

## Checks
Try switching, canceling draft changes, denied/unavailable workspaces, failed request and deep links; ensure no data from the old scope leaks into the view.

**References:** [shadcn/ui Sidebar Blocks](https://ui.shadcn.com/blocks/sidebar) supply a workspace/team switcher reference. Product code owns workspace scope and permissions.

[Back to the sidebar chooser](../../README.md).
