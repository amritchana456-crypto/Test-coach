# Password guidance

**Observed:** One screenshot compares an individual requirements checklist with a strength bar. They are different jobs, not two ways to enforce the same rule.

- [Requirements checklist](requirements-checklist/README.md): tells someone what the form will accept.
- [Strength meter](strength-meter/README.md): optional estimate of resistance to guessing.

**Agent:** Use this only in a password creation or change flow. Never add password UI to a code-only client login just to match a reference. Use the actual backend policy; don't copy the screenshot's length or uppercase/number/symbol rules. If aiming to follow [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), follow its actual password policy guidance, including avoiding composition mandates and supporting password managers, autofill, and paste. The UI is guidance, not the security control. Keep the entered value private and report server rejection clearly.

**Catalog check:** [shadcn/ui Input Group](https://ui.shadcn.com/docs/components/base/input-group) provides field layout; the rules/meter logic is separate. Magic UI and React Bits visual effects are not substitutes for password feedback.
