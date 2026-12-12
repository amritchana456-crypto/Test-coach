# Privacy-safe sign-in errors

**Observed:** The supplied Design Exceptions clip (1000085497.mp4) compares “Wrong password” with “Email or password is incorrect.” The second is better before sign-in: the screen can help someone recover without confirming whether an email belongs to an account.

| Situation | Recommended copy or action |
| --- | --- |
| Missing field or malformed email | Be specific: “Enter your email address” or “Enter an email like name@example.com.” Format checks do not depend on account existence. |
| Email/password sign-in rejected | Use one form-level message: “Email or password is incorrect.” Give “Try again” and a visible “Forgot password?” route. Don't visually blame only the password. Keep the entered email editable. |
| Password reset requested | “If there’s an account with that email, we’ll send a reset link.” Tell the user what to try next, such as checking spam or correcting the address. |
| Connection or service problem | If reliably known and unrelated to account existence, say “We couldn’t connect. Try again.” Don't claim the credentials were wrong. |

Keep the error near the form, readable without color, announced to assistive technology, and reachable with the mobile keyboard open. Don't clear useful non-secret inputs unnecessarily. In design-only work, flag the backend requirement to the authentication owner rather than altering auth logic: the actual public response must be consistent, not just the visible wording. Screen polish is not proof that the underlying sign-in protects account privacy.

**References:** [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html#authentication-responses) and [OWASP Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html). [shadcn/ui Field](https://ui.shadcn.com/docs/components/base/field) is useful for showing genuine field-level errors, not for deciding what an authentication service returns. No effect from Magic UI or React Bits is needed. See [general action error guidance](../../../../feedback/ui-states/action-error/README.md).

If the sign-in service temporarily limits attempts, use the [sign-in safety check](../../../../engineering-notes/sign-in-rate-limits/README.md) for neutral wait and recovery wording. A front-end countdown alone doesn't enforce a limit.
