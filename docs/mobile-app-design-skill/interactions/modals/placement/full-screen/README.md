# Full Screen

## In the clip
A Pipeline report expands to cover the screen.

## Instructions for the agent
Use when a task needs room, such as viewing a detailed progress report. Use a true full-screen dialog for a temporary task with a clear Close, or a normal route if deep links, reload and browser Back are expected. Do not mark an ordinary route modal. Preserve the previous screen's context when returning.

## Checks
Test Back/Close behavior without double navigation, safe areas, orientation, focus handoff, keyboard and scroll. If the user changes routes while open, verify no hidden focus trap remains.

**References:** [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/base/dialog) can be styled full screen; a route is often better for reports.

[Back to the modal chooser](../../README.md).
