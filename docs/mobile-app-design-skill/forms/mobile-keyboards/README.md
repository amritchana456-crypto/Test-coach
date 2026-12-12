# Match the mobile keyboard to the field

**What the clip shows:** a delivery form opens an alphabetic keyboard for a phone number, forcing a keyboard switch. The corrected example shows a phone keypad, an email keyboard, and a digits keypad for verification. That's three field-specific choices, not three animated input styles. This extends the [mobile touch checklist](../../foundations/mobile-touch-checklist/README.md).

| Field | Web starting point | React Native starting point |
| --- | --- | --- |
| [Phone number](phone/README.md) | `type="tel" autocomplete="tel"` | `inputMode="tel" autoComplete="tel"` |
| [Email address](email/README.md) | `type="email" autocomplete="email"` | `inputMode="email" autoComplete="email" autoCapitalize="none"` |
| [Digits-only verification code](verification-code/README.md) | `type="text" inputmode="numeric" autocomplete="one-time-code"` | `inputMode="numeric" autoComplete="one-time-code"`, checked on supported devices |

## Instructions for the agent

- Pick a semantic input type for the task, a keyboard hint for easy typing, and the suitable autocomplete hint for the field's role. These are separate. A keyboard hint changes the likely soft keyboard, **not** what pasted or hardware-keyboard input is allowed to contain. Validate according to the actual product requirements. Keyboard layouts and autofill suggestions vary by OS, browser and keyboard app.
- Values like phone numbers, PINs, and verification codes are text identifiers, not quantities. Keep leading zeros. Allow relevant punctuation like + and spaces on international numbers. Use decimal entry only for actual decimal amounts, not identifiers.
- Use one source field/value for a verification code. Styled boxes can mirror that single field if needed; don't make six disconnected fields the default. Keep paste, autofill when available, correction, and resubmission working.
- On actual iPhone and Android devices, check the shown keyboard, switching fields, paste and autofill, long/invalid input, and that the next control remains reachable when the keyboard opens. Do not claim desktop emulation proves native keyboard layout.

**Technical references:** [MDN inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode), [MDN autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete), [React Native TextInput](https://reactnative.dev/docs/textinput). In React Native, `inputMode` takes precedence over `keyboardType` when both are set; follow the installed version's docs.

**Catalog check:** [shadcn/ui Input](https://ui.shadcn.com/docs/components/base/input) and [Input OTP](https://ui.shadcn.com/docs/components/base/input-otp) are useful UI primitives, not validators. No verified free Magic UI or React Bits component was needed or found for this exact keyboard behavior. The browser or native input supplies the keyboard.
