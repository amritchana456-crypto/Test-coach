# Notification surfaces

## Present the options before implementing

Apply the [shared design decision rule](../../SKILL.md#show-recommend-then-ask). Here is what to preview specifically for notifications.

When choosing a notification, use the actual **{App_Type}**, **{User_Action}** and **{Outcome}**. If the context doesn't give them and they change the choice, ask one focused question. Don't assume an owner project. Show what the skill offers for this exact moment, not a generic list of all eight styles.

1. **Show 2–3 suitable options when there is a real choice.** Name each one and show the actual sample message. Say what triggers it, where it appears, whether it disappears or stays, and what the user can do next. If the result is still pending, don't make the preview say it succeeded.
2. **Recommend one for this app.** Give the concrete reason it fits and mention a tradeoff if it affects the choice. Label options that depend on device support, permissions, or a feature such as Undo. Don't offer a fleeting toast as the only way to recover.
3. **Ask which the user wants and wait for the choice before implementing.** If only one option fits, show that one, explain why, and confirm it rather than inventing alternatives. If the user already picked a pattern or explicitly asked you to choose and implement it, don't ask again. Describe your choice clearly.

### Example: file manager, after a file finishes moving

- **Toast:** A small message at the bottom says “Moved to Archive.” It fades on its own. If reversal is supported, it can also show **Undo**.
- **Inline confirmation:** A message above the current file list says “Moved to Archive” and offers **Open Archive**. It stays there until dismissed or the user leaves that screen.
- **My pick:** The toast for a routine move, because it confirms the action without interrupting file browsing. Pick inline if people often need to open the destination immediately.

**Which would you like: the bottom toast or the inline confirmation?**


**Observed:** The screenshot shows the same four severities with either a lightly tinted full surface or a neutral surface and colored icon. It does not show whether messages auto-dismiss, whether they are toasts, or how they announce.

**Agent:** Choose behavior first. Use a temporary toast for minor non-blocking confirmation, a persistent inline error beside the failed action, and a banner for a condition that affects an area or page. A badge indicates state and is not the notification itself. If a person must act or the information matters later, do not put it only in a timed toast. Use polite status where appropriate and reserve interrupted announcements for truly urgent events; don't steal focus or announce the same event twice. Follow [WCAG Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). For workout logging, keep a confirmation next to the button; a failed check-in save should keep the draft plus a persistent Retry.

**Appearance variants:** Start with neutral surface + colored icon and text when many messages might appear; consider tinted surface for an important isolated message. Both require readable text and a non-color signal. Dismiss only if safe to lose, and name icon-only close buttons.

**Check:** high contrast, no color, many events, dismissal, actionable message persistence, de-duplication, not obscuring navigation and screen reader behavior. [shadcn/ui Alert](https://ui.shadcn.com/docs/components/base/alert) for persistent content and [Sonner](https://ui.shadcn.com/docs/components/aria/sonner) for a toast; do not make a toast the only recovery mechanism.

[Eight notification styles](clip-index.md) maps the video to separate patterns. It distinguishes system delivery, ongoing status, and in-app feedback.
