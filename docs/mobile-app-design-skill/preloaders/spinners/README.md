# Spinners
**Use when:** the wait has no predictable content shape or a control is saving. Put text like “Saving…” beside the indicator. Use real progress if you can measure it.
**Skip when:** the content is ready, or a stable layout placeholder helps more. Don't show an indefinite spinner with no way to recover.
**Check:** simulate slow and failed requests. Keep context, avoid duplicate submits, and give readable pending/error text.
**Reference:** [shadcn/ui Spinner](https://ui.shadcn.com/docs/components/base/spinner).
