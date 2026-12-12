# Featured card

**Observed:** The pricing comparison keeps the same plan content and adds a tinted/different top surface in version B, drawing attention to the plan name, price and CTA. This is a hierarchy variant, not evidence that version B converts better.

**Agent:** Feature one meaningful card, not all cards. Use one background tint, border or clear label; keep the plan name, accurate price/billing period, and CTA readable. Keep comparison rows consistent between cards. If a plan is genuinely recommended, state why in plain text rather than relying on color. This can distinguish one pricing plan or highlight the next task in an app without adding sales graphics.

**Test:** compare against the plain card at a glance and at narrow width; check label contrast at every part of a gradient, readable CTA, and price/period clarity without color. Start with [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card); [Magic UI Magic Card](https://magicui.design/docs/components/magic-card) and [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) are visual references, not reasons to add pointer effects or motion.

**Variant:** [Focused step stack](focused-step-stack/README.md) emphasizes the current item in a sequence rather than featuring one independent card.

**Variant:** [One featured plan on a contrasting surface](single-featured-plan/README.md) applies the Von Restorff idea to a whole pricing card rather than only tinting its header.
