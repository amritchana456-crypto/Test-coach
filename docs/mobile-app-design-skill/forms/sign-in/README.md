# Sign-in options: appearance versus method

North Tech Group's “10 more Claude login pages” shows ten mockups. Five are visual treatments, four present or prioritize a way to sign in, and one changes the screen sequence. None verifies that login, delivery, or account recovery actually works.

| Clip label | What changes | Guide |
| --- | --- | --- |
| 01 Split Brand | Appearance and placement | [Split brand](visual/split-brand/README.md) |
| 02 Social First | Which supported method is offered first | [Social-first](behavior/social-first/README.md) |
| 03 Glass Card | Appearance | [Glass card](visual/glass-card/README.md) |
| 04 Magic Link | Method and check-inbox state | [Email sign-in link](behavior/magic-link/README.md) |
| 05 Code Entry | Method, with a specific entry control | [Verification code](../mobile-keyboards/verification-code/README.md) |
| 06 Passkey | Method and device prompt | [Passkeys](behavior/passkey/README.md) |
| 07 Brutalist | Appearance | [Brutalist](visual/brutalist/README.md) |
| 08 Minimal | Appearance and density | [Minimal](visual/minimal/README.md) |
| 09 Blob Background | Decorative surface | [Blob background](visual/blob-background/README.md) |
| 10 Two Step | Order of screens, not necessarily stronger authentication | [Identifier-first](behavior/two-step/README.md) |

**Start with the sign-in methods the app already supports.** Keep those the same when comparing visual options. My default: a minimal form, with a short brand header if it helps people recognize the app. Do not add a different login method simply to match a mockup. On a phone, check that the keyboard, large text, and inline errors leave the primary action reachable. Allow paste, autofill, and password-manager use where applicable; keep recovery and retry visible. See [W3C accessible authentication guidance](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).

**Catalog check:** [shadcn/ui Login Blocks](https://ui.shadcn.com/blocks/login) give layout references and [Input OTP](https://ui.shadcn.com/docs/components/base/input-otp) is a code-entry primitive. [Magic UI Aurora Text](https://magicui.design/docs/components/aurora-text) is a text treatment, not a match for the blob background. [React Bits Aurora](https://reactbits.dev/backgrounds/aurora) is a decorative background reference. None supplies working sign-in simply by rendering it.

For failed sign-in and recovery copy, see [Privacy-safe sign-in errors](behavior/privacy-safe-errors/README.md). Be specific about what the person can do, not whether an account exists.
