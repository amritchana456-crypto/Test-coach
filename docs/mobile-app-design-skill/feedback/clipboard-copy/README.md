# Clipboard copy feedback

Use a button next to text that people reuse elsewhere, such as a share link or invite code. In tile 40, the copy action becomes a local “Copied!” state. Prefer that near the control over a global toast, unless the button will disappear immediately.

- **Ready:** label what the button copies, such as “Copy invite link.” Give icon-only buttons the same accessible name. Keep the original value visible or offer a selectable version.
- **Success:** write the value after the user's button press; show “Link copied” only after the clipboard write succeeds. Keep focus on the same button. Use a short visible message and, where needed, a polite status announcement without moving focus. Reset the feedback without clearing the clipboard.
- **Failure:** say “Couldn’t copy. Select the link and copy it manually.” Leave the value reachable. On web, use the [Clipboard API](https://www.w3.org/TR/clipboard-apis/#dom-clipboard-writetext) in a supported secure context; handle rejection. Don't read the clipboard back to check whether copying worked.
- **Checks:** test keyboard and touch, blocked clipboard access, repeated taps, long labels, and reduced motion. A check icon can reinforce the message but should not be the only feedback. Do not copy sensitive text automatically or log copied values.

See [Success confirmation](../success-confirmation/README.md).

Optional visual variant: [copy-to-check morph](button-morph/README.md).
