# Phone keyboard

Use for a phone/contact field, not a number you calculate with. On the web start with a visible label and `<input id="phone" name="phone" type="tel" autocomplete="tel">`. Preserve international + and leading zeros, allow pasted formatting, then normalize and validate to the service's supported format. Do not set `type="number"` or a digits-only limit on international contact input by default. See [MDN telephone input](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/tel).

**Check:** international format, pasted spaces/hyphens, leading zero, autofill, visible correction message and keyboard on real devices. [Back to keyboard selection](../README.md).
