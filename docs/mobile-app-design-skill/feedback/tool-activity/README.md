# Assistant tool activity

**Use when:** A user benefits from knowing what an assistant is doing or what it actually finished. Example: “Checking availability…” → “Availability checked,” or “Couldn’t check availability. Try again.” Use the real tool outcome, not a timer or decorative loader.

- Show a short public action summary. If details help, offer a collapsed view with only approved user-visible inputs, results, and errors. Never display private reasoning, hidden instructions, raw arguments or logs containing credentials or personal data. A public explanation is different from exposing a reasoning trace.
- Keep pending, succeeded, failed, and canceled distinct with words. Don't claim a result for a request that was only started. Don't imply permission was granted or an external action completed merely because a component renders a checkmark. Regroup noisy updates; don't announce every repeated status.
- Check empty, pending, failure and retry, duplicate events, and what the details reveal. Test that the same meaning survives without color or animation.

**References:** [Asanshay Tool Call](https://ds.asanshay.com/chat-tool) for the visible status pattern and [shadcn/ui AI Tool](https://ui.shadcn.com/docs/ai-elements/base/tool) if supported by the project. Neither defines your privacy policy or grants permission to call tools.
