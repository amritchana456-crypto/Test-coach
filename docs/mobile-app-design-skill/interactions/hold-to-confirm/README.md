# Hold to confirm

**Use when:** A deliberate hold can reduce accidental activation in a repeated workflow and users also have a visible ordinary tap and keyboard route, such as a standard confirmation dialog. Prefer the [confirm-delete dialog](../modals/recipes/confirm-delete/README.md) for rare or high-impact actions and Undo where recovery is genuinely supported. Do not copy the clip's hold gesture onto daily actions by default.

- Label the action and the target. Give immediate, visible feedback that the hold is underway without implying the action already happened. Releasing early or receiving a pointer cancellation must reset without acting. A completed hold can arm the control; commit on release inside the target, with an opportunity to move away and cancel. Clear progress on leaving, cancellation, lost focus, or screen change. Avoid firing twice from the release click.
- Provide the same outcome without holding or timing a key, e.g. tap to open the existing confirmation dialog. Keep a plain text or static progress alternative and do not rely on color, haptics, or a motion effect. For irreversible actions, protect the action with the usual confirmation and permission checks regardless of the gesture.
- Test short tap, early release, leaving the target before release, repeat activation, touch scrolling, keyboard, and reduced motion. Verify only one action is sent.

**References:** [Asanshay Long Press Button](https://ds.asanshay.com/long-press-button) is a visual example, not verified behavior. [shadcn/ui Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) supports the conventional alternative. See [WCAG Pointer Cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html).

A directional drag on a dedicated track is [slide to confirm](../slide-to-confirm/README.md), not a timed hold.

A [guarded action](../guarded-action/README.md) uses a separate arming step instead of a timed hold.
