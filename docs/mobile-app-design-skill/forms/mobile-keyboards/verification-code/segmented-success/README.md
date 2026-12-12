# Segmented code → success

**Source:** GT Media, “OTP Verification V2,” a short visual reference shared in chat. Four visible slots fill one by one, appear to fold inward, then a green check and confirmation appear in the same area. The clip also shows a resend affordance and on-screen code fragments. It is not proof of working autofill, security, or production verification. This demo uses original code and no external assets.

**What is new:** compared with the [existing verification-code input](../README.md), this is a visual variant for the result. The earlier “Smoked Optical Glass II” OTP Fusion [state transition](../../../../motion/in-place-state-transitions/README.md) ends in a pill; here the slots converge into a small check tile. Keep the existing single-field input and truthful status rules.

## Instructions

1. Build one labeled text input with optional decorative cells. Keep leading zeros and a real native caret, paste behavior, and meaningful edit operations. The visual cells should not add four focus stops. Test selection, paste, and autofill on real devices; a visible plain input is a good fallback, especially with larger text or forced colors.
2. While a check is pending, communicate it with a label. Only a trusted backend's success can change a real verification UI to verified. A full input is not proof. Prevent duplicate requests and isolate stale responses. Show an actionable incorrect-code, expired-code or connection state and preserve the entry when it helps correction.
3. On success, optionally collapse the tiles into the check **in the same stable slot** with a text result. Don't make the animation control correctness or hold the next action. With reduced motion, show the result without the fold.
4. Resend is a separate action. Give clear pending, sent and failed states in real apps; don't animate success if nothing was sent. The demo deliberately uses a button to check rather than auto-submitting on the last digit, so partial entries and edits stay predictable.

## Try it

[Open the standalone HTML](demo.html) in a browser. Enter any four fictional digits and choose a simulated outcome. This is a purely local interaction study: no credentials, no request, no authentication, no messages and no actual verification. Do not copy its mock state machine into an authentication implementation.

**Verified in headless Chromium:** 320px and 390px simulated touch layouts, stable slot, single logical field, leading zero, keyboard submit, pending/success, incorrect/expired/connection states, reset/resend, cancellation on edit, reduced motion and forced-colors fallback. Native soft keyboard, OS autofill and screen reader behavior were not tested.

**Catalog check:** [shadcn/ui Input OTP](https://ui.shadcn.com/docs/components/base/input-otp) and its underlying [input-otp](https://github.com/guilhermerodz/input-otp) are practical input primitives. [React Bits Animated Content](https://reactbits.dev/animations/animated-content) and [Magic UI Animated Subscribe Button](https://v3.magicui.design/docs/components/animated-subscribe-button) are only motion references, not verification mechanisms or exact matches. No third-party component was installed.
