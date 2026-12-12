# Multi Step

## In the clip
The same panel shows consecutive questions and step dots.

## Instructions for the agent
Use one dialog for a short, coherent task, such as a two-step quick setup. Keep the dialog shell, step number/text, and Back/Next logic stable. Preserve answers on Back, validate the visible step, and move focus meaningfully to the step heading or error. Define cancellation and draft handling up front. If a form needs several screens, resumability or shareable URLs, use a proper full-screen flow instead of stacking dialogs.

## Checks
Open, advance, go back, fail validation, cancel with/without edits, and reopen. Check screen reader step announcements and that submitting the last step only happens once.

**References:** [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/base/dialog) for behavior; [React Bits Stepper](https://reactbits.dev/components/stepper) is a visual/flow reference, not dialog focus or validation.

[Back to the modal chooser](../../README.md).
