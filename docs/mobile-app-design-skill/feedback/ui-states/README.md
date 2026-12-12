# UI states to check before shipping

The Strategy Fox reel shows ten states in a shopping example. Use it as a checklist, not a requirement to build ten screens for every feature. Reuse today's status or an inline message where that is enough. Never use a successful animation as proof a task finished.

| Clip item | Guide |
| --- | --- |
| 01 Empty state | [Empty state](empty/README.md) |
| 02 Loading state | [Loading chooser](../../preloaders/README.md): choose skeleton, spinner or real progress by what is known |
| 03 Error state | [Action error](action-error/README.md) |
| 04 No internet | [Offline](offline/README.md) |
| 05 Slow network | [Slow network](slow-network/README.md) |
| 06 No search results | [No results](no-results/README.md) |
| 07 Permission denied | [Device permission](permission-denied/README.md) |
| 08 Session expired | [Session expired](session-expired/README.md) |
| 09 Form validation | [Validation](form-validation/README.md) |
| 10 Success state | [Success confirmation](../success-confirmation/README.md): show confirmed outcome and what happens next |

For each applicable state, note **how to reach it, what stays visible, and the next action**. Test with simulated empty data, slow responses, disconnect/reconnect, denied access, invalid input and a confirmed result. Two states can coexist (for example cached results and offline), but don't make them contradict each other. Keep people’s work where safe, the main action easy to reach, and status clear with reduced motion.

[shadcn/ui Empty](https://ui.shadcn.com/docs/components/base/empty) can provide a layout. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are visual references only; none decides why a result is empty or whether an action succeeded.
