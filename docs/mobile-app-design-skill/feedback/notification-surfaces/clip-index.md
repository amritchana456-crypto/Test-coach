# Eight notification styles

The Design Notes | UI clip shows eight patterns, not eight kinds of push notifications. Some acknowledge an action, some show ongoing or unread state, and some are rendered by the operating system. Start with the least interruptive surface that still gives the user enough time and context to act.

| Pattern | When it fits |
| --- | --- |
| [Toast with Undo](toast-with-undo/README.md) | A low-stakes action just completed, such as archiving a message. |
| [Push banner](push-banner/README.md) | A timely update matters even when the app isn’t open, such as a delivery update. |
| [Live pill](live-pill/README.md) | The user is following something happening now, such as a ride or a timer. |
| [Unread badge](unread-badge/README.md) | A quiet dot or count reminds people to check their inbox. |
| [Inline alert](../success-confirmation/README.md) | Feedback belongs beside the action or field, such as confirming sign-up or explaining a failed save. |
| [Decision dialog](../../interactions/modals/recipes/confirm-delete/README.md) | A genuine decision must be made before continuing, such as permanently deleting files. |
| [Stacked notifications](stacked-notifications/README.md) | Several related alerts can be grouped, such as new messages from one conversation. |
| [Progress toast](progress-toast/README.md) | A longer upload or export runs while people keep working. |

Before putting a notification into an app, [show the user the relevant options, recommend one, and ask them to choose](README.md#present-the-options-before-implementing).

**Don't confuse the surfaces.** A push banner gets attention from outside the current task; a live pill gives ongoing status; a progress toast tracks background work without blocking the screen. A badge doesn't need to interrupt anyone. Inline feedback stays near the source. Don't show the same event on several surfaces unless each one serves a different purpose.

**Component references:** [shadcn/ui Toast / Sonner](https://ui.shadcn.com/docs/components/sonner) and [Alert](https://ui.shadcn.com/docs/components/alert) are useful web starting points. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated List](https://reactbits.dev/components/animated-list) are visual references only; neither replaces operating-system delivery, notification grouping, or accessibility.
