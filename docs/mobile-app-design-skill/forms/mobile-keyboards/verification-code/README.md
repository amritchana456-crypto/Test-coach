# Verification-code keyboard

For a known digits-only one-time code, use one labeled field, e.g. `<input id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code">`. Keep the code as text. Use a configured length only if the product actually requires it. For codes that can contain letters, don't request a numeric-only keyboard. Verify the submitted value through the real service before displaying success; the keyboard and field styling aren't verification.

**Check:** paste a whole code including a leading zero, test correction and expired/incorrect input, and keep manual entry working when OS autofill isn't offered. If using visual boxes, verify the single logical entry and its label still work with keyboard, paste, and a screen reader. [Back to keyboard selection](../README.md).

**Visual variant:** [Segmented code → success](segmented-success/README.md) preserves one input while the result uses a short folding check animation. Includes a standalone mock demo.
