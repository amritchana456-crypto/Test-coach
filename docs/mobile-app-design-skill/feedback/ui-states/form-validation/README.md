# Form validation

Identify the exact field and say how to fix it in plain words. Link error text to its field and don't rely on red alone. Keep valid entries, allow correction, and help users find errors on submit if they are off-screen. Suggest corrections without silently rewriting the value. Don't confuse invalid input with a save error. [W3C error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html).

[Back to the release checklist](../README.md).

**When to show feedback:** Put helpful requirements before input. A checklist can tick off objective requirements as the person types a new password; don't show an error for an untouched field or the first few characters of an unfinished email. For ordinary input, try a first error on blur or submit, then update it as the person fixes that field. Keep submit validation. Don't announce each keystroke or let a local check imply a server-side action worked. For sign-in failures, use [privacy-safe messages](../../../forms/sign-in/behavior/privacy-safe-errors/README.md), not password-creation feedback. [shadcn/ui Field](https://ui.shadcn.com/docs/components/base/field) is a layout and error-text reference, not the validation policy.
